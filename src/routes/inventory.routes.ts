import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  createInventory,
  deleteInventory,
  getAllInventories,
  getInventoryById,
  updateInventory,
} from "../controllers/inventory.controller";

const router = Router();

router.post("/", authenticate, createInventory);
router.get("/", authenticate, getAllInventories);
router.get("/:id", authenticate, getInventoryById);
router.put("/:id", authenticate, updateInventory);
router.delete("/:id", authenticate, deleteInventory);

export default router;
