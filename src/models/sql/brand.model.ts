import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/mysql";

interface BrandAttributes {
  id: number;
  name: string;
  logo?: string | null;
  country?: string | null;
  website?: string | null;
  description?: string | null;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface BrandCreationAttributes
  extends Optional<BrandAttributes, "id" | "logo" | "country" | "website" | "description" | "isActive"> {}

class Brand extends Model<BrandAttributes, BrandCreationAttributes>
  implements BrandAttributes {
  public id!: number;
  public name!: string;
  public logo?: string | null;
  public country?: string | null;
  public website?: string | null;
  public description?: string | null;
  public isActive!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Brand.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(150), allowNull: false, unique: true },
    logo: { type: DataTypes.STRING(255), allowNull: true },
    country: { type: DataTypes.STRING(100), allowNull: true },
    website: { type: DataTypes.STRING(255), allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  { sequelize, tableName: "brands", timestamps: true }
);


export default Brand;