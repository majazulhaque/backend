import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/mysql";

class KYC extends Model {}

KYC.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    aadharId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    panId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    gstId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
  },
  {
    sequelize,
    modelName: "KYC",
    tableName: "kyc",
    timestamps: true,
  }
);

export default KYC;
