import type { Config } from 'jest';
import { config as loadDotenvConfig } from 'dotenv';

loadDotenvConfig({ path: __dirname + '/../.env.integrationtest' });

const config: Config = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '../src',
  testRegex: '.*\\.integration-spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  collectCoverageFrom: ['**/*.(t|j)s', '!**/*spec.ts'],
  coverageDirectory: '../integrationtest-coverage',
  testEnvironment: 'node',
  maxWorkers: 1,
  collectCoverage: true,
};

export default config;
