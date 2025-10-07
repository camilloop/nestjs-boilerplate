import { Types } from 'mongoose';

import { Book } from '../../schemas/book.schema';

export const bookData: Book = {
  _id: new Types.ObjectId('68bed01de35a5a6893ec3f88'),
  id: '68bed01de35a5a6893ec3f88',
  title: 'The Lord of the Rings',
  author: 'J.R.R. Tolkien',
  isbn: '978-3-16-148410-0',
  pages: 534,
  rating: 5,
  createdAt: new Date('2025-09-08T12:46:21.378Z'),
  updatedAt: new Date('2025-09-08T12:46:21.378Z'),
  _v: 0,
};
