// models/associations.ts

import User from "./user.model";
import Address from "./address.model";
import KYC from "./kyc.model";
import Aadhar from "./aadhar.model";
import Pan from "./pan.model";
import Gst from "./gst.model";
import Category from "./category.model";
import Subcategory from "./subcategory.model";
import Product from "./product.model";
import Brand from "./brand.model";
import Variant from "./variant.model";
import VariantImage from "./variantImage.model";
import Inventory from "./inventory.model";

export function setupAssociations() {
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

  // Category ↔ Subcategory
  Category.hasMany(Subcategory, {
    foreignKey: "categoryId",
    as: "subcategories",
  });
  Subcategory.belongsTo(Category, { foreignKey: "categoryId", as: "category" });

  // Category ↔ Product
  Category.hasMany(Product, {
    foreignKey: "categoryId",
    as: "products",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Product.belongsTo(Category, {
    foreignKey: "categoryId",
    as: "category",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // Subcategory ↔ Product
  Subcategory.hasMany(Product, {
    foreignKey: "subcategoryId",
    as: "products",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Product.belongsTo(Subcategory, {
    foreignKey: "subcategoryId",
    as: "subcategory",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // Brand ↔ Product
  Brand.hasMany(Product, {
    foreignKey: "brandId",
    as: "products",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Product.belongsTo(Brand, {
    foreignKey: "brandId",
    as: "brand",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // Product ↔ Variant
  Product.hasMany(Variant, { foreignKey: "productId", as: "variants" });
  Variant.belongsTo(Product, { foreignKey: "productId", as: "product" });

  // Variant ↔ VariantImage
  Variant.hasMany(VariantImage, { foreignKey: "variantId", as: "images" });
  VariantImage.belongsTo(Variant, { foreignKey: "variantId", as: "variant" });

  Variant.hasOne(Inventory, { foreignKey: "variantId", as: "inventory" });
  Inventory.belongsTo(Variant, { foreignKey: "variantId", as: "variant" });
}
