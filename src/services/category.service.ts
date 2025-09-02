import Subcategory from "../models/sql/subcategory.model";
import Category from "../models/sql/category.model";


export const createCategory = async (data: any) => {
  return await Category.create(data);
};

export const updateCategory = async (id: number, data: any) => {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");
  await category.update(data);
  return category;
};

export const deleteCategory = async (id: number) => {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");
  await category.destroy();
  return { message: "Category deleted successfully" };
};

export const listCategories = async () => {
  return await Category.findAll({
    include: [{ model: Subcategory, as: "subcategories" }],
  });
};