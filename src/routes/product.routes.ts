import { Router } from "express";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getProduct,
  listProducts,
} from "../controllers/product.controller";

import { productUpload } from "../middleware/uploadProduct.middleware";
import { authenticate } from "../middleware/auth.middleware";
import {
  addProductDescription,
  deleteProductDescription,
  getProductDescriptions,
  updateProductDescription,
} from "../controllers/productDescription.controller";

const router = Router();

router.post(
  "/",
  authenticate,
  productUpload.single("thumbnail"),
  createProduct
);

router.put(
  "/:id",
  authenticate,
  productUpload.single("thumbnail"),
  updateProduct
);

router.delete("/:id", authenticate, deleteProduct);

router.get("/", listProducts);
router.get("/:id", getProduct);

router.post("/description", authenticate, addProductDescription);
router.put("/description/:id", authenticate, updateProductDescription);
router.delete("/description/:id", authenticate, deleteProductDescription);
router.get("/:productId/descriptions", getProductDescriptions);

export default router;
