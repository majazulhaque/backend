// services/user.service.ts

import User from "../models/sql/user.model";
import { IAddress, IUser } from "../types/user.types";
import bcrypt from "bcryptjs";
import Gst from "../models/sql/gst.model";
import Pan from "../models/sql/pan.model";
import KYC from "../models/sql/kyc.model";
import Aadhar from "../models/sql/aadhar.model";
import Address from "../models/sql/address.model";
import { signAccessToken, verifyToken } from "../utils/jwt.util";
import { sendEmail } from "../config/nodemailer";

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

export const updateUserProfile = async (userId: string, updates: any) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  user.firstName = updates.firstName || user.firstName;
  user.lastName = updates.lastName || user.lastName;
  user.email = updates.email || user.email;
  user.phone = updates.phone || user.phone;
  user.kycStatus = updates.kycStatus || user.kycStatus;
  if (updates.profilePic) user.profilePic = updates.profilePic;

  await user.save();
  return user;
};

export const addAddress = async (userId: number, data: IAddress) => {
  return await Address.create({ ...data, userId });
};

export const updateUserAddress = async (
  userId: number,
  addressId: number,
  addressData: Partial<IAddress>
) => {
  // ✅ Check if user exists
  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  // ✅ Fetch the address by id + userId (security: user can update only their address)
  const address = await Address.findOne({ where: { id: addressId, userId } });
  if (!address) throw new Error("Address not found for this user");

  // ✅ Update the address
  await address.update(addressData);
  return address;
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

  await kyc.update({ aadharId: aadhar.id });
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

export const requestUserPasswordReset = async (email: string) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error("User not found");

  // generate short-lived reset token (15m expiry)
  const payload = { id: user.id, email: user.email, role: user.role };
  const resetToken = signAccessToken(payload);

  // create reset link
  const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

  // send email
  await sendEmail(
    user.email,
    "Password Reset",
    `<p>Click here to reset your password: 
       <a href="${resetLink}" target="_blank">${resetLink}</a>
     </p>`
  );

  return { message: "Password reset link sent to email" };
};

export const resetUserPassword = async (token: string, newPassword: string) => {
  try {
    const decoded: any = verifyToken(token); // throws if invalid/expired
    const user = await User.findByPk(decoded.id);
    if (!user) throw new Error("User not found");

    // hash new password
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    // send confirmation email
    await sendEmail(
      user.email,
      "Password Reset Successful",
      `<p>Your password has been successfully reset. If this wasn't you, please contact support immediately.</p>`
    );

    return { message: "Password reset successful" };
  } catch (err) {
    throw new Error("Invalid or expired reset token");
  }
};
