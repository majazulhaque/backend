// models/mysql/Pan.ts
import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/mysql";
import { PanAttributes, PanCreationAttributes } from "types/user.types";


class Pan extends Model<PanAttributes, PanCreationAttributes>
  implements PanAttributes {
  public id!: number;
  public number!: string;
  public documentUrl!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Pan.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    number: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true,
    },
    documentUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Pan",
    tableName: "pan",
    timestamps: true,
  }
);

export default Pan;
