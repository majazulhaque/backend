// routes/user.routes.ts
import { Router } from "express";
import {
  createAddress,
  getKycDetails,
  listAddresses,
  register,
  removeAddress,
  requestPasswordReset,
  resetPassword,
  updateAddress,
  updateProfile,
  uploadAadhar,
  uploadGst,
  uploadPan,
} from "../controllers/user.controller";
import upload from "../middleware/upload.middleware";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

// Register user with profile pic
router.post("/register", upload.single("profilePic"), register);
router.put(
  "/profile",
  authenticate,
  upload.single("profilePic"),
  updateProfile
);

// Password reset
router.post("/reset-password/request",authenticate, requestPasswordReset);
router.post("/reset-password/confirm",authenticate, resetPassword);

// Address routes
router.post("/address",authenticate, createAddress);
router.put("/address/:addressId", authenticate, updateAddress);
router.get("/address/:userId",authenticate, listAddresses);
router.delete("/address", authenticate, removeAddress);

// KYC document uploads
router.post("/aadhar",authenticate, upload.single("documentUrl"), uploadAadhar);
router.post("/pan",authenticate, upload.single("documentUrl"), uploadPan);
router.post("/gst",authenticate, upload.single("documentUrl"), uploadGst);

// Fetch KYC details
router.get("/kyc/:userId",authenticate, getKycDetails);

export default router;
