// models/associations.ts
import User from "./user.model";
import Address from "./address.model";
import KYC from "./kyc.model";
import Aadhar from "./aadhar.model";
import Pan from "./pan.model";
import Gst from "./gst.model";

// User ↔ Address
User.hasMany(Address, { foreignKey: "userId", as: "addresses" });
Address.belongsTo(User, { foreignKey: "userId" });

// User ↔ KYC
User.hasOne(KYC, { foreignKey: "userId", as: "kyc" });
KYC.belongsTo(User, { foreignKey: "userId" });

// KYC ↔ Aadhar
KYC.belongsTo(Aadhar, { foreignKey: "aadharId", as: "aadhar" });
Aadhar.hasOne(KYC, { foreignKey: "aadharId" });

// KYC ↔ Pan
KYC.belongsTo(Pan, { foreignKey: "panId", as: "pan" });
Pan.hasOne(KYC, { foreignKey: "panId" });

// KYC ↔ Gst
KYC.belongsTo(Gst, { foreignKey: "gstId", as: "gst" });
Gst.hasOne(KYC, { foreignKey: "gstId" });

export { User, Address, KYC, Aadhar, Pan, Gst };
