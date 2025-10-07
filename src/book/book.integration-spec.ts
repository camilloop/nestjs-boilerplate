import { TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';

import { BookModule } from './book.module';
import { CreateBookDto } from './dtos/create-book.dto';
import { createIntegrationTestApp } from '../_shared/test-heplers/integration-test.helper';
import { UpdateBookDto } from './dtos/update-book.dto';

describe('Book Integration Tests', () => {
  let app: INestApplication;
  let moduleRef: TestingModule;

  beforeAll(async () => {
    const testApp = await createIntegrationTestApp(BookModule);
    app = testApp.app;
    moduleRef = testApp.moduleRef;
  });

  afterAll(async () => {
    await app.close();
    await moduleRef.close();
  });

  beforeEach(async () => {
    const connection = moduleRef.get('DatabaseConnection');
    const collections = await connection.db.collections();
    for (const collection of collections) {
      await collection.deleteMany({});
    }
  });

  describe('POST /books', () => {
    it('should create a new book', async () => {
      const createBookDto: CreateBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: '978-3-16-148410-0',
        pages: 300,
        rating: 4,
      };

      const response = await request(app.getHttpServer()).post('/books').send(createBookDto).expect(201);

      expect(response.body).toMatchObject({
        id: expect.any(String),
        title: createBookDto.title,
        author: createBookDto.author,
        isbn: createBookDto.isbn,
        pages: createBookDto.pages,
        rating: createBookDto.rating,
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      });
    });

    it('should return 400 for invalid ISBN', async () => {
      const createBookDto: CreateBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: 'invalid-isbn',
        pages: 300,
        rating: 4,
      };

      await request(app.getHttpServer()).post('/books').send(createBookDto).expect(400);
    });

    it('should return 400 for duplicated ISBN', async () => {
      const createBookDto: CreateBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: '978-3-16-148410-0',
        pages: 300,
        rating: 4,
      };

      await request(app.getHttpServer()).post('/books').send(createBookDto).expect(201);
      await request(app.getHttpServer()).post('/books').send(createBookDto).expect(409);
    });

    it('should return 400 for invalid rating', async () => {
      const createBookDto: CreateBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: '978-3-16-148410-0',
        pages: 300,
        rating: 6, // Invalid rating (should be 1-5)
      };

      await request(app.getHttpServer()).post('/books').send(createBookDto).expect(400);
    });

    it('should return 400 for missing required fields', async () => {
      const createBookDto = {
        title: 'Test Book',
        // Missing author, isbn, pages, rating
      };

      await request(app.getHttpServer()).post('/books').send(createBookDto).expect(400);
    });

    it('should return 400 for negative pages', async () => {
      const createBookDto: CreateBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: '978-3-16-148410-0',
        pages: -10,
        rating: 4,
      };

      await request(app.getHttpServer()).post('/books').send(createBookDto).expect(400);
    });
  });

  describe('GET /books', () => {
    it('should return empty array when no books exist', async () => {
      const response = await request(app.getHttpServer()).get('/books').expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return all books', async () => {
      const book1: CreateBookDto = {
        title: 'Book 1',
        author: 'Author 1',
        isbn: '978-3-16-148410-0',
        pages: 200,
        rating: 3,
      };

      const book2: CreateBookDto = {
        title: 'Book 2',
        author: 'Author 2',
        isbn: '978-0-439-02348-1',
        pages: 400,
        rating: 5,
      };

      await request(app.getHttpServer()).post('/books').send(book1);
      await request(app.getHttpServer()).post('/books').send(book2);

      const response = await request(app.getHttpServer()).get('/books').expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body[0]).toMatchObject(book1);
      expect(response.body[1]).toMatchObject(book2);
    });
  });

  describe('GET /books/:id', () => {
    it('should return a book successfully', async () => {
      const createBookDto: CreateBookDto = {
        title: 'Book 1',
        author: 'Author 1',
        isbn: '978-3-16-148410-0',
        pages: 200,
        rating: 3,
      };

      const createResponse = await request(app.getHttpServer()).post('/books').send(createBookDto);

      const bookId = createResponse.body.id;

      const response = await request(app.getHttpServer()).get(`/books/${bookId}`).expect(200);

      expect(response.body).toMatchObject(createBookDto);
      expect(response.body.id).toBe(bookId);
    });

    it('should return 404 for non-existent book', async () => {
      await request(app.getHttpServer()).get('/books/507f1f77bcf86cd799439011').send().expect(404);
    });
  });

  describe('PUT /books/:id', () => {
    it('should update a book successfully', async () => {
      const createBookDto: CreateBookDto = {
        title: 'Original Title',
        author: 'Original Author',
        isbn: '978-3-16-148410-0',
        pages: 300,
        rating: 4,
      };

      const createResponse = await request(app.getHttpServer()).post('/books').send(createBookDto);

      const bookId = createResponse.body.id;

      const updateBookDto: UpdateBookDto = {
        title: 'Updated Title',
        author: 'Updated Author',
        isbn: '978-0-439-02348-1',
        pages: 350,
        rating: 5,
      };

      const response = await request(app.getHttpServer()).put(`/books/${bookId}`).send(updateBookDto).expect(200);

      expect(response.body).toMatchObject(updateBookDto);
      expect(response.body.id).toBe(bookId);
    });

    it('should return 404 for non-existent book', async () => {
      const updateDataDto: UpdateBookDto = {
        title: 'Original Title',
        author: 'Original Author',
        isbn: '978-3-16-148410-0',
        pages: 300,
        rating: 4,
      };

      await request(app.getHttpServer()).put('/books/507f1f77bcf86cd799439011').send(updateDataDto).expect(404);
    });

    it('should return 400 for invalid update data', async () => {
      const creatBookDto: CreateBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: '978-3-16-148410-0',
        pages: 300,
        rating: 4,
      };

      const createResponse = await request(app.getHttpServer()).post('/books').send(creatBookDto);

      const bookId = createResponse.body.id;

      const updateBookDto: UpdateBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: '978-3-16-148410-0',
        pages: 300,
        rating: 10, // Invalid rating
      };

      await request(app.getHttpServer()).put(`/books/${bookId}`).send(updateBookDto).expect(400);
    });
  });

  describe('DELETE /books/:id', () => {
    it('should delete a book successfully', async () => {
      const createBookDto: CreateBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: '978-3-16-148410-0',
        pages: 300,
        rating: 4,
      };

      const createResponse = await request(app.getHttpServer()).post('/books').send(createBookDto);

      const bookId = createResponse.body.id;

      await request(app.getHttpServer()).delete(`/books/${bookId}`).expect(200);
      await request(app.getHttpServer()).get(`/books/${bookId}`).expect(404);
    });

    it('should return 404 for non-existent book', async () => {
      await request(app.getHttpServer()).delete('/books/507f1f77bcf86cd799439011').expect(404);
    });
  });
});
