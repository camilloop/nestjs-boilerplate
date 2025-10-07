import { Logger, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { HealthModule } from './_shared/core/health/health.module';
import { validationSchemaConfig } from './_shared/configs/validation-schema';
import { LoggerModule } from './_shared/core/logger/logger.module';
import { BookModule } from './book/book.module';

@Module({
  imports: [
    HealthModule,
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: validationSchemaConfig,
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    LoggerModule,
    BookModule,
  ],
  providers: [Logger],
})
export class AppModule {}
