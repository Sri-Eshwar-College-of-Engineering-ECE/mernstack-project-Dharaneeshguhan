import { Schema, model, Document } from 'mongoose';

export interface ICertificate extends Document {
  company?: Schema.Types.ObjectId;
  passport?: Schema.Types.ObjectId;
  name: string;
  certificateNumber: string;
  issuedBy: string;
  issueDate: Date;
  expiryDate?: Date;
  fileUrl?: string;
  status: 'Active' | 'Expired' | 'Revoked';
  createdAt: Date;
  updatedAt: Date;
}

const CertificateSchema = new Schema<ICertificate>(
  {
    company: { type: Schema.Types.ObjectId, ref: 'Company', default: null },
    passport: { type: Schema.Types.ObjectId, ref: 'ProductPassport', default: null },
    name: { type: String, required: true },
    certificateNumber: { type: String, required: true, unique: true, index: true },
    issuedBy: { type: String, required: true },
    issueDate: { type: Date, required: true },
    expiryDate: { type: Date },
    fileUrl: { type: String },
    status: {
      type: String,
      enum: ['Active', 'Expired', 'Revoked'],
      default: 'Active',
    },
  },
  {
    timestamps: true,
  }
);

export const Certificate = model<ICertificate>('Certificate', CertificateSchema);
export default Certificate;
