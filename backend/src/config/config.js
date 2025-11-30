import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  nodeEnv: process.env.NODE_ENV || 'development',
  machineUpdateInterval: parseInt(process.env.MACHINE_UPDATE_INTERVAL) || 8000,
  useMockMode: process.env.USE_MOCK_MODE === 'true',
};
