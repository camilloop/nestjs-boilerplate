import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseFilters } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';

import { BookService } from '../services/book.service';
import { LoggerExceptionFilter } from '../../_shared/core/logger/logger.exception-filter';
import { PaginationQueryDto } from '../../_shared/dtos/pagination-query.dto';
import { CustomInternalServerErrorException, InvalidIdFormatException } from '../../_shared/errors';
import { CreateBookDto } from '../dtos/create-book.dto';
import { UniqueViolationException } from '../../_shared/errors/unique-violation.exception';
import { UpdateBookDto } from '../dtos/update-book.dto';
import { BookNotFoundException } from '../errors/book-not-found.exception';
import { BookResponseDto } from '../dtos/book-response.dto';

@ApiTags('Books')
@Controller('books')
@UseFilters(LoggerExceptionFilter)
@ApiExtraModels(
  CustomInternalServerErrorException,
  UniqueViolationException,
  BookNotFoundException,
  InvalidIdFormatException,
)
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @Get()
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Page number (default: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Items per page (default: 10)' })
  @ApiOperation({ summary: 'Get all books' })
  @ApiOkResponse({ description: 'Books retrieved successfully.', type: [BookResponseDto] })
  @ApiInternalServerErrorResponse({
    schema: {
      $ref: getSchemaPath(CustomInternalServerErrorException),
    },
  })
  async findAll(@Query() paginationQueryDto: PaginationQueryDto): Promise<BookResponseDto[]> {
    return await this.bookService.findAll(paginationQueryDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a book by ID' })
  @ApiParam({ name: 'id', description: 'ID of the book to retrieve', type: 'string' })
  @ApiOkResponse({ description: 'Book retrieved successfully.', type: BookResponseDto })
  @ApiNotFoundResponse({
    schema: {
      oneOf: [{ $ref: getSchemaPath(BookNotFoundException) }],
    },
  })
  @ApiBadRequestResponse({
    content: {
      'application/json': {
        schema: {
          oneOf: [{ $ref: getSchemaPath(InvalidIdFormatException) }],
        },
      },
    },
  })
  @ApiInternalServerErrorResponse({
    description: 'An error occurred while processing the request.',
    schema: {
      $ref: getSchemaPath(CustomInternalServerErrorException),
    },
  })
  async findOne(@Param('id') id: string): Promise<BookResponseDto> {
    return await this.bookService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create book' })
  @ApiCreatedResponse({ description: 'Book created successfully.', type: BookResponseDto })
  @ApiConflictResponse({
    schema: {
      oneOf: [{ $ref: getSchemaPath(UniqueViolationException) }],
    },
  })
  @ApiInternalServerErrorResponse({
    schema: {
      $ref: getSchemaPath(CustomInternalServerErrorException),
    },
  })
  async create(@Body() createBookDto: CreateBookDto): Promise<BookResponseDto> {
    return await this.bookService.create(createBookDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update book by id' })
  @ApiParam({ name: 'id', required: true, type: 'string', description: 'Id of book to update.' })
  @ApiOkResponse({ description: 'Book updated successfully.', type: BookResponseDto })
  @ApiNotFoundResponse({
    schema: {
      oneOf: [{ $ref: getSchemaPath(BookNotFoundException) }],
    },
  })
  @ApiBadRequestResponse({
    content: {
      'application/json': {
        schema: {
          oneOf: [{ $ref: getSchemaPath(InvalidIdFormatException) }],
        },
      },
    },
  })
  @ApiInternalServerErrorResponse({
    schema: {
      $ref: getSchemaPath(CustomInternalServerErrorException),
    },
  })
  async update(@Param('id') id: string, @Body() dto: UpdateBookDto): Promise<BookResponseDto> {
    return await this.bookService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete book by id' })
  @ApiParam({ name: 'id', required: true, type: 'string', description: 'Id of book to delete.' })
  @ApiOkResponse({ description: 'Book deleted successfully.', type: BookResponseDto })
  @ApiNotFoundResponse({
    schema: {
      oneOf: [{ $ref: getSchemaPath(BookNotFoundException) }],
    },
  })
  @ApiBadRequestResponse({
    content: {
      'application/json': {
        schema: {
          oneOf: [{ $ref: getSchemaPath(InvalidIdFormatException) }],
        },
      },
    },
  })
  @ApiInternalServerErrorResponse({
    schema: {
      $ref: getSchemaPath(CustomInternalServerErrorException),
    },
  })
  async delete(@Param('id') id: string): Promise<BookResponseDto> {
    return await this.bookService.delete(id);
  }
}
