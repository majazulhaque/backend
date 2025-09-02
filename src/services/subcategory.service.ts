import Category from "../models/sql/category.model";
import Subcategory from "../models/sql/subcategory.model";

export const createSubcategory = async (data: any) => {
  return await Subcategory.create(data);
};

export const updateSubcategory = async (id: number, data: any) => {
  const subcategory = await Subcategory.findByPk(id);
  if (!subcategory) throw new Error("Subcategory not found");
  await subcategory.update(data);
  return subcategory;
};

export const deleteSubcategory = async (id: number) => {
  const subcategory = await Subcategory.findByPk(id);
  if (!subcategory) throw new Error("Subcategory not found");
  await subcategory.destroy();
  return { message: "Subcategory deleted successfully" };
};

export const listSubcategories = async () => {
  return await Subcategory.findAll({
    include: [{ model: Category, as: "category" }],
  });
};
