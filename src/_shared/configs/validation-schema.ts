import * as Joi from 'joi';

import { LoggerLevel } from '../core/configs/logger-level.enum';

export const validationSchemaConfig = Joi.object({
  PROCESS_NAME: Joi.string().required(),
  NODE_ENV: Joi.string().valid('development', 'production', 'test', 'provision').default('production'),
  PORT: Joi.number().default(3000),
  MONGODB_URI: Joi.string().required(),
  LOG_LEVEL: Joi.string()
    .valid(...Object.values(LoggerLevel))
    .default(LoggerLevel.Info),
});
