import Brand from "../models/sql/brand.model";
import Category from "../models/sql/category.model";
import Product from "../models/sql/product.model";
import Subcategory from "../models/sql/subcategory.model";
import Variant from "../models/sql/variant.model";

export const createProduct = async (data: any) => {
  return await Product.create({
    name: data.name,
    thumbnailUrl: data.thumbnailUrl,
    categoryId: parseInt(data.categoryId, 10),
    subcategoryId: parseInt(data.subcategoryId, 10),
    brandId: parseInt(data.brandId, 10),
  });
};

// ✅ Update Product
export const updateProduct = async (id: string, data: any) => {
  const product = await Product.findByPk(id);
  if (!product) throw new Error("Product not found");

  await product.update({
    name: data.name ?? product.name,
    thumbnailUrl: data.thumbnailUrl ?? product.thumbnailUrl,
    categoryId: data.categoryId
      ? parseInt(data.categoryId, 10)
      : product.categoryId,
    subcategoryId: data.subcategoryId
      ? parseInt(data.subcategoryId, 10)
      : product.subcategoryId,
    brandId: data.brandId ? parseInt(data.brandId, 10) : product.brandId,
  });

  return product;
};

// ✅ Delete Product
export const deleteProduct = async (id: string) => {
  const product = await Product.findByPk(id);
  if (!product) throw new Error("Product not found");
  await product.destroy();
  return { message: "Product deleted successfully" };
};

// ✅ Get Product By ID
export const getProductById = async (id: string) => {
  return await Product.findByPk(id, {
    include: [
      { model: Category, as: "category" },
      { model: Subcategory, as: "subCategory" },
      { model: Brand, as: "brand" },
      { model: Variant, as: "variants" },
    ],
  });
};

// ✅ List Products with Filters
export const listProducts = async (filters: any) => {
  const where: any = {};

  if (filters.categoryId) where.categoryId = Number(filters.categoryId);
  if (filters.brandId) where.brandId = Number(filters.brandId);
  if (filters.minPrice && filters.maxPrice) {
    where.price = {
      $gte: Number(filters.minPrice),
      $lte: Number(filters.maxPrice),
    };
  }

  return await Product.findAll({
    where,
    include: [
      { model: Category, as: "category" },
      { model: Subcategory, as: "subCategory" },
      { model: Brand, as: "brand" },
      { model: Variant, as: "variants" },
    ],
    order: [["createdAt", "DESC"]],
  });
};
