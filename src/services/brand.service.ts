import Brand from "../models/sql/brand.model";

export const createBrand = async (data: any) => {
  return await Brand.create(data);
};

export const updateBrand = async (id: number, data: any) => {
  const brand = await Brand.findByPk(id);
  if (!brand) throw new Error("Brand not found");
  await brand.update(data);
  return brand;
};

export const deleteBrand = async (id: number) => {
  const brand = await Brand.findByPk(id);
  if (!brand) throw new Error("Brand not found");
  await brand.destroy();
  return { message: "Brand deleted successfully" };
};

export const listBrands = async () => {
  return await Brand.findAll();
};
