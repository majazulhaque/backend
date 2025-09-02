import { Request, Response } from "express";
import * as inventoryService from "../services/inventory.service";

export const createInventory = async (req: Request, res: Response) => {
  try {
    const inventory = await inventoryService.createInventory(req.body);
    res.status(201).json(inventory);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error creating inventory", error: error.message });
  }
};

export const getAllInventories = async (req: Request, res: Response) => {
  try {
    const inventories = await inventoryService.getAllInventories();
    res.status(200).json(inventories);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error fetching inventories", error: error.message });
  }
};

export const getInventoryById = async (req: Request, res: Response) => {
  try {
    const inventory = await inventoryService.getInventoryById(
      Number(req.params.id)
    );
    if (!inventory)
      return res.status(404).json({ message: "Inventory not found" });
    res.status(200).json(inventory);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error fetching inventory", error: error.message });
  }
};

export const updateInventory = async (req: Request, res: Response) => {
  try {
    const inventory = await inventoryService.updateInventory(
      Number(req.params.id),
      req.body
    );
    if (!inventory)
      return res.status(404).json({ message: "Inventory not found" });
    res.status(200).json(inventory);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error updating inventory", error: error.message });
  }
};

export const deleteInventory = async (req: Request, res: Response) => {
  try {
    const inventory = await inventoryService.deleteInventory(
      Number(req.params.id)
    );
    if (!inventory)
      return res.status(404).json({ message: "Inventory not found" });
    res.status(200).json({ message: "Inventory deleted successfully" });
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error deleting inventory", error: error.message });
  }
};
