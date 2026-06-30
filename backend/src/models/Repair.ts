import { Schema, model, Document } from 'mongoose';

export interface IPartReplaced {
  partName: string;
  partCode: string;
  cost: number;
}

export interface IRepair extends Document {
  passport: Schema.Types.ObjectId;
  customer: Schema.Types.ObjectId;
  repairCenter: Schema.Types.ObjectId;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  technicianReport?: string;
  partsReplaced: IPartReplaced[];
  cost: number;
  images: string[];
  feedback?: {
    rating: number;
    comment?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const PartReplacedSchema = new Schema<IPartReplaced>({
  partName: { type: String, required: true },
  partCode: { type: String, required: true },
  cost: { type: Number, required: true, default: 0 },
});

const RepairSchema = new Schema<IRepair>(
  {
    passport: { type: Schema.Types.ObjectId, ref: 'ProductPassport', required: true, index: true },
    customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    repairCenter: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
    technicianReport: { type: String },
    partsReplaced: [PartReplacedSchema],
    cost: { type: Number, required: true, default: 0 },
    images: [{ type: String }],
    feedback: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String },
    },
  },
  {
    timestamps: true,
  }
);

export const Repair = model<IRepair>('Repair', RepairSchema);
export default Repair;
