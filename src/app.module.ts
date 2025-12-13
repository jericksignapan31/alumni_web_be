import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CampusModule } from './campus/campus.module';
import { RoleModule } from './role/role.module';
import { UserModule } from './user/user.module';
import { PostModule } from './post/post.module';
import { AlumniRecordModule } from './alumni-record/alumni-record.module';
import { DocumentRecordModule } from './document-record/document-record.module';
import { EmploymentTrackingModule } from './employment-tracking/employment-tracking.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const databaseUrl = configService.get<string>('DATABASE_URL');
        const dbPassword = configService.get<string>('DB_PASSWORD');

        console.log('🔧 TypeORM Config:', {
          url: databaseUrl
            ? databaseUrl.replace(/:[^@]*@/, ':***@')
            : 'UNDEFINED',
          password: dbPassword ? '***' : 'UNDEFINED',
        });

        if (databaseUrl) {
          return {
            type: 'postgres' as any,
            url: databaseUrl,
            entities: [
              __dirname + '/entities/campus.entity{.ts,.js}',
              __dirname + '/entities/role.entity{.ts,.js}',
              __dirname + '/entities/user.entity{.ts,.js}',
              __dirname + '/entities/user-profile.entity{.ts,.js}',
              __dirname + '/entities/post.entity{.ts,.js}',
              __dirname + '/entities/alumni-record.entity{.ts,.js}',
              __dirname + '/entities/document-record.entity{.ts,.js}',
              __dirname + '/entities/employment-tracking.entity{.ts,.js}',
            ],
            synchronize: false,
            logging: false,
            ssl: {
              rejectUnauthorized: false,
            },
            extra: {
              connectionTimeoutMillis: 10000,
              idleTimeoutMillis: 30000,
              max: 10,
            },
          };
        }

        // Fallback to individual parameters
        return {
          type: 'postgres',
          host: configService.get<string>('DB_HOST') || 'localhost',
          port: parseInt(configService.get<string>('DB_PORT') || '5432'),
          username: configService.get<string>('DB_USERNAME') || 'postgres',
          password: configService.get<string>('DB_PASSWORD') || '',
          database: configService.get<string>('DB_NAME') || 'postgres',
          entities: [__dirname + '/../**/*.entity{.ts,.js}'],
          synchronize: configService.get<string>('NODE_ENV') === 'development',
          logging: configService.get<string>('NODE_ENV') === 'development',
          ssl: {
            rejectUnauthorized: false,
          },
        };
      },
    }),
    AuthModule,
    CampusModule,
    RoleModule,
    UserModule,
    PostModule,
    AlumniRecordModule,
    DocumentRecordModule,
    EmploymentTrackingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
