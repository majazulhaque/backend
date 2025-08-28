import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/mysql";
import { AadharAttributes, AadharCreationAttributes } from "types/user.types";



class Aadhar
  extends Model<AadharAttributes, AadharCreationAttributes>
  implements AadharAttributes
{
  public id!: number;
  public number!: string;
  public documentUrl!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Aadhar.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    documentUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "aadhars",
  }
);

export default Aadhar;
