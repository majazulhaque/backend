import { Request, Response } from "express";
import * as variantService from "../services/variant.service";

export const createVariant = async (req: Request, res: Response) => {
  try {
    const variant = await variantService.createVariant(req.body);
    res.status(201).json({ success: true, data: variant });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateVariant = async (req: Request, res: Response) => {
  try {
    const variant = await variantService.updateVariant(
      parseInt(req.params.id),
      req.body
    );
    res.json({ success: true, data: variant });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteVariant = async (req: Request, res: Response) => {
  try {
    await variantService.deleteVariant(parseInt(req.params.id));
    res.json({ success: true, message: "Variant deleted successfully" });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const listVariants = async (req: Request, res: Response) => {
  try {
    const variants = await variantService.listVariants();
    res.json({ success: true, data: variants });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const addVariantImage = async (req: Request, res: Response) => {
  try {
    const { variantId } = req.params;
    const { altText, sortOrder } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image file is required" });
    }

    const imageUrl = `/uploads/products/${req.file.filename}`;

    const variantImage = await variantService.addVariantImageService(
      Number(variantId),
      imageUrl,
      altText,
      sortOrder ? Number(sortOrder) : 0
    );

    return res.status(201).json({
      message: "Variant image added successfully",
      data: variantImage,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

export const deleteVariantImage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await variantService.deleteVariantImageService(Number(id));

    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};
