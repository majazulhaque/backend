// routes/user.routes.ts
import { Router } from "express";
import { 
  createAddress, 
  getKycDetails, 
  listAddresses, 
  register, 
  removeAddress, 
  uploadAadhar, 
  uploadGst, 
  uploadPan 
} from "../controllers/user.controller";
import upload from "../middleware/upload.middleware"; // ✅ configured multer instance

const router = Router();

// Register user with profile pic
router.post("/register", upload.single("profilePic"), register);

// Address routes
router.post("/address", createAddress);
router.get("/address/:userId", listAddresses);
router.delete("/address", removeAddress);

// KYC document uploads
router.post("/aadhar", upload.single("documentUrl"), uploadAadhar);
router.post("/pan", upload.single("documentUrl"), uploadPan);
router.post("/gst", upload.single("documentUrl"), uploadGst);

// Fetch KYC details
router.get("/kyc/:userId", getKycDetails);

export default router;
