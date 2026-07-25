import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import appConfig from './app.config';
import authConfig from './auth.config';
import databaseConfig from './database.config';
import redisConfig from './redis.config';
import aiConfig from './ai.config';
import { validateEnv } from './env.validation';
import { LoggerService } from '../common/logging/logger.service';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, authConfig, databaseConfig, redisConfig, aiConfig],
      validate: validateEnv,
    }),
  ],
  providers: [LoggerService],
  exports: [LoggerService],
})
export class ConfigurationModule {}
