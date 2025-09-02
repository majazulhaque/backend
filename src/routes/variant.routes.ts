import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  addVariantImage,
  createVariant,
  deleteVariant,
  deleteVariantImage,
  listVariants,
  updateVariant,
} from "../controllers/variant.controller";
import { productUpload } from "../middleware/uploadProduct.middleware";

const router = Router();

router.post("/", authenticate, createVariant);
router.put("/:id", authenticate, updateVariant);
router.delete("/:id", authenticate, deleteVariant);
router.get("/", listVariants);

router.post(
  "/:variantId/image",
  authenticate,
  productUpload.single("image"),
  addVariantImage
);
router.delete("/image/:id", authenticate, deleteVariantImage);

export default router;
