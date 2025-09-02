import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/mysql";

interface VariantAttributes {
  id: number;
  productId: number;
  sku: string;
  attributes: Record<string, string | number | null>;
  barcode?: string | null;
  stockQuantity: number;
  salesPrice: number;
  mrpPrice: number;
  offerPercentage?: number | null;
  modelYear?: number | null;
  weight?: number | null;
  material?: string | null;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface VariantCreationAttributes
  extends Optional<
    VariantAttributes,
    | "id"
    | "barcode"
    | "offerPercentage"
    | "modelYear"
    | "weight"
    | "material"
  > {}

class Variant extends Model<VariantAttributes, VariantCreationAttributes>
  implements VariantAttributes {
  public id!: number;
  public productId!: number;
  public sku!: string;
  public attributes!: Record<string, string | number | null>;
  public barcode?: string | null;
  public stockQuantity!: number;
  public salesPrice!: number;
  public mrpPrice!: number;
  public offerPercentage?: number | null;
  public modelYear?: number | null;
  public weight?: number | null;
  public material?: string | null;
  public isActive!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Variant.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    productId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    sku: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    attributes: { type: DataTypes.JSON, allowNull: false, defaultValue: {} },
    barcode: { type: DataTypes.STRING(100), allowNull: true, unique: true },
    stockQuantity: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    salesPrice: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    mrpPrice: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    offerPercentage: { type: DataTypes.DECIMAL(5, 2), allowNull: true },
    modelYear: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    weight: { type: DataTypes.FLOAT, allowNull: true },
    material: { type: DataTypes.STRING(100), allowNull: true },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  { sequelize, tableName: "variants", timestamps: true }
);


export default Variant;