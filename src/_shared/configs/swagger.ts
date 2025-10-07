import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
  .setTitle('Books Tracker API')
  .setDescription('Books Tracker API')
  .setVersion('1.0')
  .build();
