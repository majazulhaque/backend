// services/user.service.ts

import User from "../models/sql/user.model";
import { IAddress, IUser } from "../types/user.types";
import bcrypt from "bcryptjs";
import Gst from "../models/sql/gst.model";
import Pan from "../models/sql/pan.model";
import KYC from "../models/sql/kyc.model";
import Aadhar from "../models/sql/aadhar.model";
import Address from "../models/sql/address.model";

export const registerUser = async (data: IUser, profilePic?: string) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    password: hashedPassword,
    role: "user", // default
    kycStatus: "pending", // default
    profilePic: profilePic || null, // uploaded file path
  });

  return user;
};

export const addAddress = async (userId: number, data: IAddress) => {
  return await Address.create({ ...data, userId });
};

export const getUserAddresses = async (userId: number) => {
  return await Address.findAll({ where: { userId } });
};

export const deleteAddress = async (addressId: number, userId: number) => {
  return await Address.destroy({ where: { id: addressId, userId } });
};

export const addAadhar = async (
  userId: number,
  number: string,
  documentUrl: string
) => {
  const aadhar = await Aadhar.create({ number, documentUrl });
  const [kyc] = await KYC.findOrCreate({
    where: { userId },
    defaults: { userId },
  });

  await kyc.update({ aadharId: aadhar.id }); // ✅ now works
  return aadhar;
};

export const addPan = async (
  userId: number,
  number: string,
  documentUrl: string
) => {
  const pan = await Pan.create({ number, documentUrl });
  await (await KYC.findOne({ where: { userId } }))?.update({ panId: pan.id });
  return pan;
};

export const addGst = async (
  userId: number,
  number: string,
  documentUrl: string
) => {
  const gst = await Gst.create({ number, documentUrl });
  await (await KYC.findOne({ where: { userId } }))?.update({ gstId: gst.id });
  return gst;
};

export const getUserKyc = async (userId: number) => {
  return await KYC.findOne({
    where: { userId },
    include: [
      { model: Aadhar, as: "aadhar" },
      { model: Pan, as: "pan" },
      { model: Gst, as: "gst" },
    ],
  });
};