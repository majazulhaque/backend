// controllers/userController.ts
import { NextFunction, Request, Response } from "express";
import {
  addAadhar,
  addAddress,
  updateUserAddress,
  addGst,
  addPan,
  deleteAddress,
  getUserAddresses,
  getUserKyc,
  registerUser,
  updateUserProfile,
  requestUserPasswordReset,
  resetUserPassword,
} from "../services/user.service";

export const register = async (req: Request, res: Response) => {
  try {
    const { file } = req; // multer file
    const profilePic = file ? file.path : null;

    if (!profilePic) {
      return res.status(400).json({ message: "Profile picture is required" });
    }

    const user = await registerUser(req.body, profilePic);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        role: user.role,
        kycStatus: user.kycStatus,
        profilePic: user.profilePic,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error registering user", error });
  }
};

export const createAddress = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body; // 🔑 from auth later
    const address = await addAddress(userId, req.body);
    res.status(201).json({ message: "Address added successfully", address });
  } catch (error) {
    res.status(500).json({ message: "Error adding address", error });
  }
};

export const updateAddress = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id;
    const { addressId } = req.params;
    const updatedAddress = await updateUserAddress(
      userId,
      Number(addressId),
      req.body
    );
    res.json({ message: "Address updated", address: updatedAddress });
  } catch (err) {
    next(err);
  }
};

export const listAddresses = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const addresses = await getUserAddresses(Number(userId));
    res.json(addresses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching addresses", error });
  }
};

export const removeAddress = async (req: Request, res: Response) => {
  try {
    const { addressId, userId } = req.body;
    await deleteAddress(addressId, userId);
    res.json({ message: "Address deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting address", error });
  }
};

export const uploadAadhar = async (req: Request, res: Response) => {
  try {
    const { userId, number } = req.body;
    const file = req.file;
    if (!file)
      return res.status(400).json({ message: "Aadhar document required" });

    const aadhar = await addAadhar(userId, number, file.path);
    res.status(201).json({ message: "Aadhar uploaded", aadhar });
  } catch (error) {
    res.status(500).json({ message: "Error uploading Aadhar", error });
  }
};

export const uploadPan = async (req: Request, res: Response) => {
  try {
    const { userId, number } = req.body;
    const file = req.file;
    if (!file)
      return res.status(400).json({ message: "PAN document required" });

    const pan = await addPan(userId, number, file.path);
    res.status(201).json({ message: "PAN uploaded", pan });
  } catch (error) {
    res.status(500).json({ message: "Error uploading PAN", error });
  }
};

export const uploadGst = async (req: Request, res: Response) => {
  try {
    const { userId, number } = req.body;
    const file = req.file;
    if (!file)
      return res.status(400).json({ message: "GST document required" });

    const gst = await addGst(userId, number, file.path);
    res.status(201).json({ message: "GST uploaded", gst });
  } catch (error) {
    res.status(500).json({ message: "Error uploading GST", error });
  }
};

export const getKycDetails = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const kyc = await getUserKyc(Number(userId));
    res.json(kyc);
  } catch (error) {
    res.status(500).json({ message: "Error fetching KYC", error });
  }
};

export const updateProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id; // from authMiddleware
    const updatedUser = await updateUserProfile(userId, {
      ...req.body,
      profilePic: req.file?.path || undefined,
    });
    res.json({ message: "Profile updated", user: updatedUser });
  } catch (err) {
    next(err);
  }
};

export const requestPasswordReset = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await requestUserPasswordReset(req.body.email);
    res.json({ message: "Password reset link sent to email" });
  } catch (err) {
    next(err);
  }
};

export const resetPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { token, newPassword } = req.body;
    await resetUserPassword(token, newPassword);
    res.json({ message: "Password reset successful" });
  } catch (err) {
    next(err);
  }
};
