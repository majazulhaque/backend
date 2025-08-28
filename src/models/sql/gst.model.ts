// models/mysql/Gst.ts
import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/mysql";
import { GstAttributes, GstCreationAttributes } from "types/user.types";


class Gst extends Model<GstAttributes, GstCreationAttributes>
  implements GstAttributes {
  public id!: number;
  public number!: string;
  public documentUrl!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Gst.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    number: {
      type: DataTypes.STRING(15),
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
    modelName: "Gst",
    tableName: "gst",
    timestamps: true,
  }
);

export default Gst;
