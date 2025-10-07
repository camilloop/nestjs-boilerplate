import { Types } from 'mongoose';
import { Test } from '@nestjs/testing';
import { createMock } from '@golevelup/ts-jest';

import { BookService } from './book.service';
import { BookRepository } from '../repositories/mongodb/book.repository';
import { BookBuilder, CreateBookDtoBuilder, UpdateBookDtoBuilder } from '../tests/fixtures';
import { BookNotFoundException } from '../errors/book-not-found.exception';

describe('BookService', () => {
  let service: BookService;
  let bookRepository: BookRepository;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        BookService,
        {
          provide: BookRepository,
          useValue: createMock<BookRepository>(),
        },
      ],
    }).compile();

    service = module.get<BookService>(BookService);
    bookRepository = module.get<BookRepository>(BookRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return an array of books', async () => {
      const book1 = BookBuilder().build();
      const book2 = BookBuilder()
        ._id(new Types.ObjectId('68bed01de35a5a6893ec3f89'))
        .id('68bed01de35a5a6893ec3f89')
        .build();
      const books = [book1, book2];

      jest.spyOn(bookRepository, 'findAll').mockResolvedValue(books);

      const result = await service.findAll({ page: 1, limit: 10 });

      expect(bookRepository.findAll).toHaveBeenCalledTimes(1);
      expect(bookRepository.findAll).toHaveBeenCalledWith({ page: 1, limit: 10 });
      expect(result).toEqual([
        {
          id: book1.id,
          title: book1.title,
          author: book1.author,
          isbn: book1.isbn,
          pages: book1.pages,
          rating: book1.rating,
          createdAt: book1.createdAt,
          updatedAt: book1.updatedAt,
        },
        {
          id: book2.id,
          title: book2.title,
          author: book2.author,
          isbn: book2.isbn,
          pages: book2.pages,
          rating: book2.rating,
          createdAt: book2.createdAt,
          updatedAt: book2.updatedAt,
        },
      ]);
    });
  });

  describe('findOne', () => {
    it('should return a book by ID', async () => {
      const bookId = '68bed01de35a5a6893ec3f88';
      const book = BookBuilder().build();

      jest.spyOn(bookRepository, 'findOne').mockResolvedValue(book);

      const result = await service.findOne(bookId);

      expect(bookRepository.findOne).toHaveBeenCalledTimes(1);
      expect(bookRepository.findOne).toHaveBeenCalledWith(bookId);
      expect(result).toEqual({
        id: book.id,
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        pages: book.pages,
        rating: book.rating,
        createdAt: book.createdAt,
        updatedAt: book.updatedAt,
      });
    });

    it('should throw BookNotFoundException if book is not found', async () => {
      const bookId = 'non-existent-id';

      jest.spyOn(bookRepository, 'findOne').mockResolvedValue(null);

      await expect(service.findOne(bookId)).rejects.toThrow(BookNotFoundException);
      expect(bookRepository.findOne).toHaveBeenCalledTimes(1);
      expect(bookRepository.findOne).toHaveBeenCalledWith(bookId);
    });
  });

  describe('create', () => {
    it('should create a new book', async () => {
      const createBookDto = CreateBookDtoBuilder().build();
      const createdBook = BookBuilder().build();

      jest.spyOn(bookRepository, 'create').mockResolvedValue(createdBook);

      const result = await service.create(createBookDto);

      expect(bookRepository.create).toHaveBeenCalledTimes(1);
      expect(bookRepository.create).toHaveBeenCalledWith(createBookDto);
      expect(result).toEqual({
        id: createdBook.id,
        title: createdBook.title,
        author: createdBook.author,
        isbn: createdBook.isbn,
        pages: createdBook.pages,
        rating: createdBook.rating,
        createdAt: createdBook.createdAt,
        updatedAt: createdBook.updatedAt,
      });
    });
  });

  describe('update', () => {
    it('should update a book by ID', async () => {
      const bookId = '68bed01de35a5a6893ec3f88';
      const updateBookDto = UpdateBookDtoBuilder().build();
      const updatedBook = BookBuilder().title('The Lord of the Rings2').build();

      jest.spyOn(bookRepository, 'update').mockResolvedValue(updatedBook);

      const result = await service.update(bookId, updateBookDto);

      expect(bookRepository.update).toHaveBeenCalledTimes(1);
      expect(bookRepository.update).toHaveBeenCalledWith(bookId, updateBookDto);
      expect(result).toEqual({
        id: updatedBook.id,
        title: updatedBook.title,
        author: updatedBook.author,
        isbn: updatedBook.isbn,
        pages: updatedBook.pages,
        rating: updatedBook.rating,
        createdAt: updatedBook.createdAt,
        updatedAt: updatedBook.updatedAt,
      });
    });

    it('should throw BookNotFoundException if book is not found', async () => {
      const bookId = 'non-existent-id';
      const updateBookDto = UpdateBookDtoBuilder().build();

      jest.spyOn(bookRepository, 'update').mockResolvedValue(null);

      await expect(service.update(bookId, updateBookDto)).rejects.toThrow(BookNotFoundException);
      expect(bookRepository.update).toHaveBeenCalledTimes(1);
      expect(bookRepository.update).toHaveBeenCalledWith(bookId, updateBookDto);
    });
  });

  describe('delete', () => {
    it('should delete a book by ID', async () => {
      const bookId = '68bed01de35a5a6893ec3f88';
      const deletedBook = BookBuilder().build();

      jest.spyOn(bookRepository, 'delete').mockResolvedValue(deletedBook);

      const result = await service.delete(bookId);

      expect(bookRepository.delete).toHaveBeenCalledTimes(1);
      expect(bookRepository.delete).toHaveBeenCalledWith(bookId);
      expect(result).toEqual({
        id: deletedBook.id,
        title: deletedBook.title,
        author: deletedBook.author,
        isbn: deletedBook.isbn,
        pages: deletedBook.pages,
        rating: deletedBook.rating,
        createdAt: deletedBook.createdAt,
        updatedAt: deletedBook.updatedAt,
      });
    });

    it('should throw BookNotFoundException if book is not found', async () => {
      const bookId = 'non-existent-id';

      jest.spyOn(bookRepository, 'delete').mockResolvedValue(null);

      await expect(service.delete(bookId)).rejects.toThrow(BookNotFoundException);
      expect(bookRepository.delete).toHaveBeenCalledTimes(1);
      expect(bookRepository.delete).toHaveBeenCalledWith(bookId);
    });
  });
});
