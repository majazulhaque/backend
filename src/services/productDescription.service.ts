import productDescriptionModel, {
  IProductDescription,
} from "../models/mongo/productDescription.model";

export const addDescription = async (data: Partial<IProductDescription>) => {
  const newDescription = new productDescriptionModel(data);
  return await newDescription.save();
};

// Update Product Description
export const updateDescription = async (
  id: string,
  data: Partial<IProductDescription>
) => {
  return await productDescriptionModel.findByIdAndUpdate(id, data, {
    new: true,
  });
};

// Delete Product Description
export const deleteDescription = async (id: string) => {
  return await productDescriptionModel.findByIdAndDelete(id);
};

// Get all Descriptions for a Product
export const getDescriptionsByProductId = async (productId: number) => {
  return await productDescriptionModel.find({ productId }).lean();
};
