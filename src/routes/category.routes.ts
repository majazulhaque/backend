import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from "../controllers/category.controller";
import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { createUploader } from "../middleware/upload.middleware";

const router = Router();

const categoryUpload = createUploader("category");

router.post("/", authenticate, categoryUpload.single("logo"), createCategory);

// Update category
router.put("/:id", authenticate, categoryUpload.single("logo"), updateCategory);

// Delete category
router.delete("/:id", authenticate, deleteCategory);

// List all categories
router.get("/", listCategories);

export default router;
