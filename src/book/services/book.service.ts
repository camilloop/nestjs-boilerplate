import { Injectable } from '@nestjs/common';

import { Book } from '../schemas/book.schema';
import { PaginationQueryDto } from '../../_shared/dtos/pagination-query.dto';
import { CreateBookDto } from '../dtos/create-book.dto';
import { UpdateBookDto } from '../dtos/update-book.dto';
import { BookRepository } from '../repositories/mongodb/book.repository';
import { BookNotFoundException } from '../errors/book-not-found.exception';
import { BookResponseDto } from '../dtos/book-response.dto';

@Injectable()
export class BookService {
  constructor(private readonly bookRepository: BookRepository) {}

  async findAll(paginationQueryDto: PaginationQueryDto): Promise<BookResponseDto[]> {
    const books = await this.bookRepository.findAll(paginationQueryDto);

    return books.map((book) => this.#mapToDto(book));
  }

  async findOne(id: string): Promise<BookResponseDto> {
    const book = await this.bookRepository.findOne(id);

    if (!book) {
      throw new BookNotFoundException(id);
    }

    return this.#mapToDto(book);
  }

  async create(createBookDto: CreateBookDto): Promise<BookResponseDto> {
    return this.#mapToDto(await this.bookRepository.create(createBookDto));
  }

  async update(id: string, updateBookDto: UpdateBookDto): Promise<BookResponseDto> {
    const book = await this.bookRepository.update(id, updateBookDto);

    if (!book) {
      throw new BookNotFoundException(id);
    }

    return this.#mapToDto(book);
  }

  async delete(id: string): Promise<BookResponseDto> {
    const book = await this.bookRepository.delete(id);

    if (!book) {
      throw new BookNotFoundException(id);
    }

    return this.#mapToDto(book);
  }

  #mapToDto(book: Book): BookResponseDto {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      pages: book.pages,
      rating: book.rating,
      createdAt: book.createdAt,
      updatedAt: book.updatedAt,
    };
  }
}
