import { Schema, model, Document } from 'mongoose';

export interface IProductPassport extends Document {
  product: Schema.Types.ObjectId;
  serialNumber: string;
  batchNumber: string;
  manufacturingDate: Date;
  manufacturingFacility: string;
  qrCodeUrl?: string;
  status: 'In Production' | 'In Transit' | 'In Warehouse' | 'In Retail' | 'Active' | 'Under Repair' | 'Recycled';
  currentOwner: Schema.Types.ObjectId | null;
  currentCompanyOwner: Schema.Types.ObjectId | null;
  warranty: {
    startDate?: Date;
    endDate?: Date;
    status: 'Inactive' | 'Active' | 'Expired' | 'Claimed';
  };
  sustainabilityScore: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProductPassportSchema = new Schema<IProductPassport>(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    serialNumber: { type: String, required: true, unique: true, index: true },
    batchNumber: { type: String, required: true, index: true },
    manufacturingDate: { type: Date, required: true },
    manufacturingFacility: { type: String, required: true },
    qrCodeUrl: { type: String },
    status: {
      type: String,
      enum: ['In Production', 'In Transit', 'In Warehouse', 'In Retail', 'Active', 'Under Repair', 'Recycled'],
      default: 'In Production',
    },
    currentOwner: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    currentCompanyOwner: { type: Schema.Types.ObjectId, ref: 'Company', default: null },
    warranty: {
      startDate: { type: Date },
      endDate: { type: Date },
      status: {
        type: String,
        enum: ['Inactive', 'Active', 'Expired', 'Claimed'],
        default: 'Inactive',
      },
    },
    sustainabilityScore: { type: Number, min: 0, max: 100, default: 100 },
  },
  {
    timestamps: true,
  }
);

export const ProductPassport = model<IProductPassport>('ProductPassport', ProductPassportSchema);
export default ProductPassport;
