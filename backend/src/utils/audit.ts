import { AuditLog } from '../models/AuditLog';
import { logger } from './logger';

export const logAudit = async (
  userId: string | null,
  action: string,
  entity: string,
  entityId?: string,
  details?: any,
  ipAddress?: string,
  userAgent?: string
): Promise<void> => {
  try {
    await AuditLog.create({
      user: userId,
      action,
      entity,
      entityId,
      ipAddress,
      userAgent,
      details,
    });
  } catch (error: any) {
    logger.error(`Failed to write Audit Log: ${error.message}`);
  }
};
export default logAudit;
