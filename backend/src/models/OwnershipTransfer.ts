import { Schema, model, Document } from 'mongoose';

export interface IOwnershipTransfer extends Document {
  passport: Schema.Types.ObjectId;
  sender: Schema.Types.ObjectId;
  receiver: Schema.Types.ObjectId;
  status: 'Pending' | 'Completed' | 'Rejected';
  initiatedAt: Date;
  completedAt?: Date;
  digitalSignature?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OwnershipTransferSchema = new Schema<IOwnershipTransfer>(
  {
    passport: { type: Schema.Types.ObjectId, ref: 'ProductPassport', required: true, index: true },
    sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['Pending', 'Completed', 'Rejected'],
      default: 'Pending',
    },
    initiatedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    digitalSignature: { type: String },
  },
  {
    timestamps: true,
  }
);

export const OwnershipTransfer = model<IOwnershipTransfer>('OwnershipTransfer', OwnershipTransferSchema);
export default OwnershipTransfer;
