import { OmitType } from '@nestjs/swagger';

import { Book } from '../schemas/book.schema';

export class BookResponseDto extends OmitType(Book, ['_id', '_v'] as const) {}
