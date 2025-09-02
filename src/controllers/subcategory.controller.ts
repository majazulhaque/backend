import { Request, Response } from "express";
import * as subCategoryService from "../services/subcategory.service";



// ----------------- SUBCATEGORY -----------------
export const createSubcategory = async (req: Request, res: Response) => {
  try {
    const { name, slug, categoryId } = req.body;
    const logo = req.file ? `/uploads/subcategory/${req.file.filename}` : null;

    const subcategory = await subCategoryService.createSubcategory({
      name,
      slug,
      categoryId,
      logo,
    });

    res.status(201).json({ success: true, data: subcategory });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateSubcategory = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { name, slug, categoryId, isActive } = req.body;
    const logo = req.file
      ? `/uploads/subcategory/${req.file.filename}`
      : undefined;

    const subcategory = await subCategoryService.updateSubcategory(id, {
      name,
      slug,
      categoryId,
      isActive,
      ...(logo && { logo }),
    });

    res.json({ success: true, data: subcategory });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteSubcategory = async (req: Request, res: Response) => {
  try {
    await subCategoryService.deleteSubcategory(parseInt(req.params.id));
    res.json({ success: true, message: "Subcategory deleted successfully" });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const listSubcategories = async (req: Request, res: Response) => {
  try {
    const subcategories = await subCategoryService.listSubcategories();
    res.json({ success: true, data: subcategories });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
