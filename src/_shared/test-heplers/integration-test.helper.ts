// src/_shared/test-helpers/integration-test.helper.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe, Type } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

export async function createIntegrationTestApp(moduleToImport: Type<unknown>): Promise<{
  app: INestApplication;
  moduleRef: TestingModule;
}> {
  const moduleRef = await Test.createTestingModule({
    imports: [MongooseModule.forRoot(process.env.MONGODB_URI!), moduleToImport],
  }).compile();

  const app = moduleRef.createNestApplication();

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  await app.init();

  return { app, moduleRef };
}
