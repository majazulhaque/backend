import { Request, Response } from "express";
import * as productDescriptionService from "../services/productDescription.service";

export const addProductDescription = async (req: Request, res: Response) => {
  try {
    const description = await productDescriptionService.addDescription(
      req.body
    );
    res.status(201).json({ success: true, data: description });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Product Description
export const updateProductDescription = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const description = await productDescriptionService.updateDescription(
      id,
      req.body
    );

    if (!description) {
      return res
        .status(404)
        .json({ success: false, message: "Description not found" });
    }

    res.json({ success: true, data: description });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Product Description
export const deleteProductDescription = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await productDescriptionService.deleteDescription(id);

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Description not found" });
    }

    res.json({ success: true, message: "Description deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Descriptions for a Product
export const getProductDescriptions = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const descriptions =
      await productDescriptionService.getDescriptionsByProductId(
        Number(productId)
      );

    res.json({ success: true, data: descriptions });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
