import Inventory from "../models/sql/inventory.model";

export const createInventory = async (data: any) => {
  return await Inventory.create({
    variantId: data.variantId,
    quantityInStock: data.quantityInStock || 0,
    reorderLevel: data.reorderLevel || null,
    lastChecked: data.lastChecked || null,
  });
};

export const getAllInventories = async () => {
  return await Inventory.findAll({ include: ["variant"] });
};

export const getInventoryById = async (id: number) => {
  return await Inventory.findByPk(id, { include: ["variant"] });
};

export const updateInventory = async (id: number, data: any) => {
  const inventory = await Inventory.findByPk(id);
  if (!inventory) return null;

  await inventory.update({
    quantityInStock: data.quantityInStock ?? inventory.quantityInStock,
    reorderLevel: data.reorderLevel ?? inventory.reorderLevel,
    lastChecked: data.lastChecked ?? inventory.lastChecked,
  });

  return inventory;
};

export const deleteInventory = async (id: number) => {
  const inventory = await Inventory.findByPk(id);
  if (!inventory) return null;

  await inventory.destroy();
  return inventory;
};
