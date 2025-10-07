import { OmitType } from '@nestjs/swagger';

import { Book } from '../schemas/book.schema';

export class CreateBookDto extends OmitType(Book, ['_id', '_v', 'id', 'createdAt', 'updatedAt'] as const) {}
