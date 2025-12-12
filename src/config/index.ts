export const config = {
  app: {
    name: 'Alumni Web API',
    version: '0.0.1',
    description: 'Backend API for Alumni Web Platform',
  },
  server: {
    port: parseInt(process.env.PORT || '3000'),
    host: process.env.HOST || 'localhost',
    environment: process.env.NODE_ENV || 'development',
  },
  api: {
    prefix: process.env.API_PREFIX || '/api',
    version: process.env.API_VERSION || 'v1',
  },
  cors: {
    origin: '*',
    credentials: true,
  },
};

export default config;
