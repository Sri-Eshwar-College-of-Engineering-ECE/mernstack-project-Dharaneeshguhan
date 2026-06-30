import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export interface CustomError extends Error {
  statusCode?: number;
  code?: number;
  errors?: any;
}

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let error = { ...err };
  error.message = err.message;

  logger.error(`${req.method} ${req.originalUrl} - Error: ${err.message}`);

  // Mongoose Bad ObjectId
  if (err.name === 'CastError') {
    res.status(400).json({
      success: false,
      message: 'Resource not found with that identifier.',
    });
    return;
  }

  // Mongoose Duplicate Key
  if (err.code === 11000) {
    res.status(400).json({
      success: false,
      message: 'Duplicate value entered. Record already exists.',
    });
    return;
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors || {}).map((val: any) => val.message);
    res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: message,
    });
    return;
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error',
  });
};
