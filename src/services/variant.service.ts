import VariantImage from "../models/sql/variantImage.model";
import Variant from "../models/sql/variant.model";

export const createVariant = async (data: any) => {
  return await Variant.create(data);
};

export const updateVariant = async (id: number, data: any) => {
  const variant = await Variant.findByPk(id);
  if (!variant) throw new Error("Variant not found");
  await variant.update(data);
  return variant;
};

export const deleteVariant = async (id: number) => {
  const variant = await Variant.findByPk(id);
  if (!variant) throw new Error("Variant not found");
  await variant.destroy();
  return { message: "Variant deleted successfully" };
};

export const listVariants = async () => {
  return await Variant.findAll({
    include: [{ model: VariantImage, as: "images" }],
  });
};

export const addVariantImageService = async (
  variantId: number,
  imageUrl: string,
  altText?: string,
  sortOrder: number = 0
) => {
  return await VariantImage.create({
    variantId,
    imageUrl,
    altText,
    sortOrder,
  });
};

export const deleteVariantImageService = async (id: number) => {
  const image = await VariantImage.findByPk(id);
  if (!image) {
    throw new Error("Variant image not found");
  }
  await image.destroy();
  return { message: "Variant image deleted successfully" };
};
