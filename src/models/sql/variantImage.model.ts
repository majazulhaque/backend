import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/mysql";

interface VariantImageAttributes {
  id: number;
  variantId: number;
  imageUrl: string;
  altText?: string | null;
  sortOrder: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface VariantImageCreationAttributes
  extends Optional<VariantImageAttributes, "id" | "altText" | "sortOrder"> {}

class VariantImage extends Model<VariantImageAttributes, VariantImageCreationAttributes>
  implements VariantImageAttributes {
  public id!: number;
  public variantId!: number;
  public imageUrl!: string;
  public altText?: string | null;
  public sortOrder!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

VariantImage.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    variantId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    imageUrl: { type: DataTypes.STRING(500), allowNull: false },
    altText: { type: DataTypes.STRING(255), allowNull: true },
    sortOrder: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
  },
  { sequelize, tableName: "variant_images", timestamps: true }
);

export default VariantImage;