import { Schema, model, Document } from 'mongoose';

export interface IMaterial {
  materialName: string;
  percentage: number;
  isRecycled: boolean;
  source?: string;
}

export interface ISpecification {
  key: string;
  value: string;
}

export interface IProduct extends Document {
  name: string;
  modelNumber: string;
  category: string;
  description?: string;
  manufacturer: Schema.Types.ObjectId;
  specifications: ISpecification[];
  manualUrl?: string;
  images: string[];
  materials: IMaterial[];
  carbonFootprint: {
    co2eKg: number;
    waterLiters: number;
    energyKwh: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const MaterialSchema = new Schema<IMaterial>({
  materialName: { type: String, required: true },
  percentage: { type: Number, required: true },
  isRecycled: { type: Boolean, default: false },
  source: { type: String },
});

const SpecificationSchema = new Schema<ISpecification>({
  key: { type: String, required: true },
  value: { type: String, required: true },
});

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, index: true },
    modelNumber: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true },
    description: { type: String },
    manufacturer: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    specifications: [SpecificationSchema],
    manualUrl: { type: String },
    images: [{ type: String }],
    materials: [MaterialSchema],
    carbonFootprint: {
      co2eKg: { type: Number, required: true, default: 0 },
      waterLiters: { type: Number, required: true, default: 0 },
      energyKwh: { type: Number, required: true, default: 0 },
    },
  },
  {
    timestamps: true,
  }
);

export const Product = model<IProduct>('Product', ProductSchema);
export default Product;
