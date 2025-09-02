import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/mysql";
import Variant from "./variant.model";

interface InventoryAttributes {
  id: number;
  variantId: number;
  quantityInStock: number;
  reorderLevel?: number | null;
  lastChecked?: Date | null;
}

interface InventoryCreationAttributes extends Optional<InventoryAttributes, "id" | "reorderLevel" | "lastChecked"> {}

class Inventory extends Model<InventoryAttributes, InventoryCreationAttributes> implements InventoryAttributes {
  public id!: number;
  public variantId!: number;
  public quantityInStock!: number;
  public reorderLevel?: number | null;
  public lastChecked?: Date | null;
}

Inventory.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    variantId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    quantityInStock: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    reorderLevel: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    lastChecked: { type: DataTypes.DATE, allowNull: true }
  },
  { sequelize, tableName: "inventories", timestamps: true }
);

Variant.hasOne(Inventory, { foreignKey: "variantId", as: "inventory" });
Inventory.belongsTo(Variant, { foreignKey: "variantId", as: "variant" });

export default Inventory;
