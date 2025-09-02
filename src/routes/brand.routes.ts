import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { createUploader } from "../middleware/upload.middleware";
import {
  createBrand,
  deleteBrand,
  listBrands,
  updateBrand,
} from "../controllers/brand.controller";

const router = Router();

const brandUpload = createUploader("brand");

router.post("/", authenticate, brandUpload.single("logo"), createBrand);
router.put("/:id", authenticate, brandUpload.single("logo"), updateBrand);
router.delete("/:id", authenticate, deleteBrand);
router.get("/", listBrands);

export default router;
