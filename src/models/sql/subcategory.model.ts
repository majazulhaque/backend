import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/mysql";

interface SubcategoryAttributes {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  logo?: string | null;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface SubcategoryCreationAttributes
  extends Optional<SubcategoryAttributes, "id" | "slug" | "logo" | "isActive"> {}

class Subcategory extends Model<SubcategoryAttributes, SubcategoryCreationAttributes>
  implements SubcategoryAttributes {
  public id!: number;
  public categoryId!: number;
  public name!: string;
  public slug!: string;
  public logo?: string | null;
  public isActive!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Subcategory.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    categoryId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    name: { type: DataTypes.STRING(100), allowNull: false },
    slug: { type: DataTypes.STRING(120), allowNull: false, unique: true },
    logo: { type: DataTypes.STRING(255), allowNull: true },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  { sequelize, tableName: "subcategories", timestamps: true }
);


export default Subcategory;