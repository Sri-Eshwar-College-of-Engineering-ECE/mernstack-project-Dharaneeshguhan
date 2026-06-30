import { Schema, model, Document } from 'mongoose';

export interface IBranch {
  name: string;
  location: string;
  branchType: string;
}

export interface ICompany extends Document {
  name: string;
  taxId: string;
  type: 'Manufacturer' | 'Supplier' | 'Logistics' | 'Retailer' | 'Service Center';
  logo?: string;
  website?: string;
  email?: string;
  phone?: string;
  address: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
  };
  branches: IBranch[];
  departments: string[];
  certificates: Schema.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const BranchSchema = new Schema<IBranch>({
  name: { type: String, required: true },
  location: { type: String, required: true },
  branchType: { type: String, required: true },
});

const CompanySchema = new Schema<ICompany>(
  {
    name: { type: String, required: true, unique: true, index: true },
    taxId: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: ['Manufacturer', 'Supplier', 'Logistics', 'Retailer', 'Service Center'],
      required: true,
    },
    logo: { type: String },
    website: { type: String },
    email: { type: String },
    phone: { type: String },
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      zipCode: String,
    },
    branches: [BranchSchema],
    departments: [String],
    certificates: [{ type: Schema.Types.ObjectId, ref: 'Certificate' }],
  },
  {
    timestamps: true,
  }
);

export const Company = model<ICompany>('Company', CompanySchema);
export default Company;
