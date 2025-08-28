// src/routes/index.ts
import { Router } from "express";
import userRoutes from "./user.routes";

const router = Router();


// Mount User Routes
router.use("/users", userRoutes);

export default router;
