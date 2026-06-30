import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import dotenv from 'dotenv';
dotenv.config();
import "./config/mail";

// Load environment variables
dotenv.config();

// Config & Utils
import { connectDB } from './config/db';
import { logger } from './utils/logger';
import { errorHandler } from './middlewares/error';

// Routes
import authRoutes from './routes/authRoutes';
import companyRoutes from './routes/companyRoutes';
import productRoutes from './routes/productRoutes';
import passportRoutes from './routes/passportRoutes';
import repairRoutes from './routes/repairRoutes';
import analyticsRoutes from './routes/analyticsRoutes';

// Connect Database
connectDB();

const app = express();
const server = http.createServer(app);

// ============================================
// Allowed Origins
// ============================================

const allowedOrigins =
  process.env.ALLOWED_ORIGINS?.split(',') || [
    process.env.FRONTEND_URL || 'http://localhost:5173',
  ];

// ============================================
// Socket.IO
// ============================================

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

// Make socket available inside routes
app.use((req: any, res, next) => {
  req.io = io;
  next();
});

// ============================================
// Middlewares
// ============================================

app.use(helmet());

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ============================================
// HTTP Logger
// ============================================

app.use((req, res, next) => {
  logger.http(`${req.method} ${req.originalUrl}`);
  next();
});

// ============================================
// Rate Limiter
// ============================================

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
});

app.use('/api', limiter);

// ============================================
// Root Route
// ============================================

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    application: 'BharatLifeLedger',
    version: '1.0.0',
    message: 'Enterprise Digital Product Passport API',
    database: 'Connected',
    environment: process.env.NODE_ENV,
    timestamp: new Date(),
  });
});

// ============================================
// Health Check
// ============================================

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'Healthy',
    database: 'Connected',
    uptime: process.uptime(),
    timestamp: new Date(),
  });
});

// ============================================
// API Routes
// ============================================

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/companies', companyRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/passports', passportRoutes);
app.use('/api/v1/repairs', repairRoutes);
app.use('/api/v1/analytics', analyticsRoutes);

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'BharatLifeLedger API',
      version: '1.0.0',
      description: 'Enterprise Product Passport API with authentication, passport tracking, repairs, and analytics.',
    },
    servers: [
      {
        url: process.env.API_BASE_URL || 'http://localhost:5000/api/v1',
        description: 'Local development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ============================================
// 404 Handler
// ============================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API Route Not Found',
    path: req.originalUrl,
  });
});

// ============================================
// Global Error Handler
// ============================================

app.use(errorHandler);

// ============================================
// Socket.IO Events
// ============================================

io.on('connection', (socket) => {
  logger.info(`Socket Connected: ${socket.id}`);

  socket.on('join', (userId: string) => {
    socket.join(userId);
    logger.info(`User joined room: ${userId}`);
  });

  socket.on('disconnect', () => {
    logger.info(`Socket Disconnected: ${socket.id}`);
  });
});

// ============================================
// Start Server
// ============================================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  logger.info(
    `🚀 BharatLifeLedger Server running on http://localhost:${PORT}`
  );
  logger.info(`🌍 Environment: ${process.env.NODE_ENV}`);
});