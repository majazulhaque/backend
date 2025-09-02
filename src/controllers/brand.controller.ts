import { Request, Response } from "express";
import * as brandService from "../services/brand.service";

export const createBrand = async (req: Request, res: Response) => {
  try {
    const { name, country, website, description } = req.body;
    const logo = req.file ? `/uploads/brand/${req.file.filename}` : null;

    const brand = await brandService.createBrand({
      name,
      country,
      website,
      description,
      logo,
    });

    res.status(201).json({ success: true, data: brand });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateBrand = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { name, country, website, description, isActive } = req.body;
    const logo = req.file ? `/uploads/brand/${req.file.filename}` : undefined;

    const brand = await brandService.updateBrand(id, {
      name,
      country,
      website,
      description,
      isActive,
      ...(logo && { logo }),
    });

    res.json({ success: true, data: brand });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteBrand = async (req: Request, res: Response) => {
  try {
    await brandService.deleteBrand(parseInt(req.params.id));
    res.json({ success: true, message: "Brand deleted successfully" });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const listBrands = async (req: Request, res: Response) => {
  try {
    const brands = await brandService.listBrands();
    res.json({ success: true, data: brands });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
