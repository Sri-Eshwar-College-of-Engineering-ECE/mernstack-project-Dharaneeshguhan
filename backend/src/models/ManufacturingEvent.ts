import { Schema, model, Document } from 'mongoose';

export interface IManufacturingEvent extends Document {
  passport: Schema.Types.ObjectId;
  eventType: 'Manufactured' | 'Inspected' | 'Shipped' | 'Received' | 'Ownership Transferred' | 'Repaired' | 'Recycled';
  company: Schema.Types.ObjectId;
  location: string;
  recordedBy: Schema.Types.ObjectId;
  description: string;
  details?: Schema.Types.Mixed;
  timestamp: Date;
}

const ManufacturingEventSchema = new Schema<IManufacturingEvent>(
  {
    passport: { type: Schema.Types.ObjectId, ref: 'ProductPassport', required: true, index: true },
    eventType: {
      type: String,
      enum: ['Manufactured', 'Inspected', 'Shipped', 'Received', 'Ownership Transferred', 'Repaired', 'Recycled'],
      required: true,
    },
    company: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    location: { type: String, required: true },
    recordedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    description: { type: String, required: true },
    details: { type: Schema.Types.Mixed },
    timestamp: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

export const ManufacturingEvent = model<IManufacturingEvent>('ManufacturingEvent', ManufacturingEventSchema);
export default ManufacturingEvent;
