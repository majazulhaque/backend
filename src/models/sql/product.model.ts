import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/mysql";
interface ProductAttributes {
  id: number;
  categoryId: number;
  subcategoryId: number;
  brandId: number;
  name: string;
  isActive?: boolean;
  thumbnailUrl?: string | null;
  mongoDocId?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProductCreationAttributes
  extends Optional<
    ProductAttributes,
    "id" | "brandId" | "thumbnailUrl" | "mongoDocId"
  > {}

class Product
  extends Model<ProductAttributes, ProductCreationAttributes>
  implements ProductAttributes
{
  public id!: number;
  public categoryId!: number;
  public subcategoryId!: number;
  public brandId!: number;
  public name!: string;
  public isActive!: boolean;
  public thumbnailUrl?: string | null;
  public mongoDocId?: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    categoryId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    subcategoryId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    brandId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    name: { type: DataTypes.STRING(255), allowNull: false },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    thumbnailUrl: { type: DataTypes.STRING(500), allowNull: true },
    mongoDocId: { type: DataTypes.STRING(50), allowNull: true },
  },
  { sequelize, tableName: "products", timestamps: true }
);

export default Product;
