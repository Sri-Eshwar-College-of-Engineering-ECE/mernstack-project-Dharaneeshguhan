import { Schema, model, Document } from 'mongoose';

export interface IAuditLog extends Document {
  user?: Schema.Types.ObjectId;
  action: string;
  entity: string;
  entityId?: Schema.Types.ObjectId;
  ipAddress?: string;
  userAgent?: string;
  details?: Schema.Types.Mixed;
  timestamp: Date;
}

const AuditLogSchema = new Schema<IAuditLog>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    action: { type: String, required: true, index: true },
    entity: { type: String, required: true },
    entityId: { type: Schema.Types.ObjectId },
    ipAddress: { type: String },
    userAgent: { type: String },
    details: { type: Schema.Types.Mixed },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  {
    timestamps: false,
  }
);

export const AuditLog = model<IAuditLog>('AuditLog', AuditLogSchema);
export default AuditLog;
