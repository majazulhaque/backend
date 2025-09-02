import { Request, Response } from "express";
import * as categoryService from "../services/category.service";

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, slug, description } = req.body;
    const logo = req.file ? `/uploads/category/${req.file.filename}` : null;

    const category = await categoryService.createCategory({
      name,
      slug,
      description,
      logo,
    });

    res.status(201).json({ success: true, data: category });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { name, slug, description, isActive } = req.body;
    const logo = req.file
      ? `/uploads/category/${req.file.filename}`
      : undefined;

    const category = await categoryService.updateCategory(id, {
      name,
      slug,
      description,
      isActive,
      ...(logo && { logo }),
    });

    res.json({ success: true, data: category });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    await categoryService.deleteCategory(parseInt(req.params.id));
    res.json({ success: true, message: "Category deleted successfully" });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const listCategories = async (req: Request, res: Response) => {
  try {
    const categories = await categoryService.listCategories();
    res.json({ success: true, data: categories });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
