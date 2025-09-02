import { Request, Response } from "express";
import * as productService from "../services/product.service";



export const createProduct = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const thumbnail = req.file ? req.file.path : null;

    const product = await productService.createProduct({ ...data, thumbnail });
    res.status(201).json({ success: true, data: product });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const thumbnail = req.file ? req.file.path : null;

    const updated = await productService.updateProduct(id, {
      ...data,
      thumbnail,
    });
    res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await productService.deleteProduct(id);
    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);
    res.status(200).json({ success: true, data: product });
  } catch (error: any) {
    res.status(404).json({ success: false, message: error.message });
  }
};

export const listProducts = async (req: Request, res: Response) => {
  try {
    const filters = req.query;
    const products = await productService.listProducts(filters);
    res.status(200).json({ success: true, data: products });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

