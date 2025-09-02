// src/routes/index.ts
import { Router } from "express";
import userRoutes from "./user.routes";
import authRoutes from "./auth.routes";
import productRoutes from "./product.routes";
import categoryRoutes from "./category.routes";
import subcategoryRoutes from "./subCategory.routes";
import brandRoutes from "./brand.routes";
import variantRoutes from "./variant.routes";
import inventoryRoutes from "./inventory.routes";

const router = Router();

// Mount User Routes
router.use("/users", userRoutes);
router.use("/auth", authRoutes);
router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);
router.use("/subcategories", subcategoryRoutes);
router.use("/brands", brandRoutes);
router.use("/inventories", inventoryRoutes);
router.use("/variants", variantRoutes);

export default router;
