import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { Book } from '../../schemas/book.schema';
import { PaginationQueryDto } from '../../../_shared/dtos/pagination-query.dto';
import { CreateBookDto } from '../../dtos/create-book.dto';
import { InvalidIdFormatException } from '../../../_shared/errors';
import { UpdateBookDto } from '../../dtos/update-book.dto';
import { UniqueViolationException } from '../../../_shared/errors/unique-violation.exception';

export class BookRepository {
  constructor(@InjectModel(Book.name) private bookModel: Model<Book>) {}

  async findAll(paginationQuery: PaginationQueryDto): Promise<Book[]> {
    const { page = 1, limit = 10 } = paginationQuery;

    const foo = await this.bookModel
      .find()
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    console.log(JSON.stringify(foo[0]));

    return foo;
  }

  async findOne(id: string): Promise<Book | null> {
    try {
      return await this.bookModel.findById(id).exec();
    } catch (error) {
      if (error.name === 'CastError' && error.kind === 'ObjectId') {
        throw new InvalidIdFormatException(id);
      }

      throw error;
    }
  }

  async create(createBookDto: CreateBookDto): Promise<Book> {
    try {
      return await this.bookModel.create(createBookDto);
    } catch (error) {
      if (error.code === 11000) {
        throw new UniqueViolationException(error.message);
      }

      throw error;
    }
  }

  async update(id: string, updateBookDto: UpdateBookDto): Promise<Book | null> {
    try {
      return await this.bookModel.findByIdAndUpdate(id, updateBookDto, { new: true });
    } catch (error) {
      if (error.name === 'CastError' && error.kind === 'ObjectId') {
        throw new InvalidIdFormatException(id);
      }

      throw error;
    }
  }

  async delete(id: string): Promise<Book | null> {
    try {
      return await this.bookModel.findByIdAndDelete(id);
    } catch (error) {
      if (error.name === 'CastError' && error.kind === 'ObjectId') {
        throw new InvalidIdFormatException(id);
      }

      throw error;
    }
  }
}
