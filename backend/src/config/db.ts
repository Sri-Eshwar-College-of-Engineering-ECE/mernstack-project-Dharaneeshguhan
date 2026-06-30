import mongoose from "mongoose";
import { logger } from "../utils/logger";

const RETRY_INTERVAL_MS = 5000;
const DEFAULT_LOCAL_MONGO = "mongodb://127.0.0.1:27017/bharat-ledger";

mongoose.set("strictQuery", true);

const connect = async () => {
  const uri = process.env.MONGODB_URI || DEFAULT_LOCAL_MONGO;
  const fallbackUri = process.env.MONGODB_FALLBACK_URI || DEFAULT_LOCAL_MONGO;
  const isSrvUri = uri.startsWith("mongodb+srv://");

  try {
    logger.info(`Connecting to MongoDB using ${isSrvUri ? "SRV" : "standard"} URI...`);

    const conn = await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    logger.info("==================================");
    logger.info(`MongoDB Connected`);
    logger.info(`Host : ${conn.connection.host}`);
    logger.info(`Database : ${conn.connection.name}`);
    logger.info("==================================");
  } catch (err: any) {
    console.error("FULL MONGODB ERROR");
    console.error(err);

    logger.error(err.message);

    if (isSrvUri && err.code === "ECONNREFUSED") {
      logger.warn("Atlas SRV lookup failed. Falling back to standard MongoDB URI if configured.");

      try {
        const conn = await mongoose.connect(fallbackUri, {
          autoIndex: true,
          serverSelectionTimeoutMS: 10000,
          socketTimeoutMS: 45000,
        });

        logger.info("==================================");
        logger.info(`MongoDB Connected`);
        logger.info(`Host : ${conn.connection.host}`);
        logger.info(`Database : ${conn.connection.name}`);
        logger.info("==================================");
        return;
      } catch (fallbackErr: any) {
        console.error("FULL MONGODB FALLBACK ERROR");
        console.error(fallbackErr);
        logger.error(fallbackErr.message);
      }
    }

    setTimeout(connect, RETRY_INTERVAL_MS);
  }
};

export const connectDB = connect;