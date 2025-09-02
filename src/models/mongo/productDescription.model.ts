import mongoose, { Schema, Document } from "mongoose";

export interface IProductDescription extends Document {
  productId: number; // SQL product id
  longDescription?: string;
  features?: string[];
  technicalDetails?: Record<string, any>;
  careInstructions?: string;
  certifications?: string[];
  videoLinks?: string[];
  warrantyInfo?: string;
  extraAttributes?: Record<string, any>;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProductDescriptionSchema = new Schema<IProductDescription>(
  {
    productId: { type: Number, required: true, index: true, unique: true },
    longDescription: { type: String },
    features: [String],
    technicalDetails: { type: Schema.Types.Mixed },
    careInstructions: { type: String },
    certifications: [String],
    videoLinks: [String],
    warrantyInfo: { type: String },
    extraAttributes: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

ProductDescriptionSchema.index({ longDescription: "text", extraAttributes: "text" });

export default mongoose.model<IProductDescription>("ProductDescription", ProductDescriptionSchema);