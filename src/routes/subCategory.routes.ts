import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { createUploader } from "../middleware/upload.middleware";
import {
  createSubcategory,
  deleteSubcategory,
  listSubcategories,
  updateSubcategory,
} from "../controllers/subcategory.controller";

const router = Router();

const subcategoryUpload = createUploader("subcategory");

router.post(
  "/",
  authenticate,
  subcategoryUpload.single("logo"),
  createSubcategory
);
router.put(
  "/:id",
  authenticate,
  subcategoryUpload.single("logo"),
  updateSubcategory
);
router.delete("/:id", authenticate, deleteSubcategory);
router.get("/", listSubcategories);

export default router;
