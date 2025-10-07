import { ConflictException } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';

export class UniqueViolationException extends ConflictException {
  @ApiProperty({ example: 409, description: 'HTTP status code' })
  statusCode: number;

  @ApiProperty({ example: 'Key (isbn)=(978-3-16-148410-0) already exists', description: 'Error message' })
  message: string;

  @ApiProperty({ example: 'Conflict', description: 'Short description of the HTTP error' })
  error: string;

  constructor(message: string) {
    super(message);
  }
}
