import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// Debug: Log environment variables
const dbPassword = process.env.DB_PASSWORD;
console.log('DB Config Debug:', {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USERNAME,
  password: dbPassword ? '***' : 'UNDEFINED',
  database: process.env.DB_NAME,
});

export const typeormConfig: TypeOrmModuleOptions = {
  type: (process.env.DB_TYPE as any) || 'postgres', // Changed to postgres for Supabase
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: String(process.env.DB_PASSWORD || ''),
  database: process.env.DB_NAME || 'postgres',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.NODE_ENV === 'development',
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : false,
};
