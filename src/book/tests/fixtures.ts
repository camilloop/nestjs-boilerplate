import { Builder, IBuilder } from 'builder-pattern';

import { CreateBookDto } from '../dtos/create-book.dto';
import { UpdateBookDto } from '../dtos/update-book.dto';
import { Book } from '../schemas/book.schema';
import { bookData } from './data/book-data';
import * as CreateBookDtoData from './data/create-book-dto.json';
import * as UpdateBookDtoData from './data/update-book-dto.json';

export const CreateBookDtoBuilder = (): IBuilder<CreateBookDto> => Builder<CreateBookDto>(CreateBookDtoData);

export const UpdateBookDtoBuilder = (): IBuilder<UpdateBookDto> => Builder<UpdateBookDto>(UpdateBookDtoData);

export const BookBuilder = (): IBuilder<Book> => Builder<Book>(bookData);
