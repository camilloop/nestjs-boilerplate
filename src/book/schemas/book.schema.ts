import { IsInt, IsISBN, IsNotEmpty, IsPositive, IsString, Max, Min } from 'class-validator';
import { Types } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({
  timestamps: true,
})
export class Book {
  _id: Types.ObjectId;

  _v: number;

  @ApiProperty({ example: '507f1f77bcf86cd799439011', description: 'Unique identifier of the book' })
  id: string;

  @Prop({ required: true })
  @ApiProperty({ example: 'The Lord of the Rings', description: 'Title of the book' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @Prop({ required: true })
  @ApiProperty({ example: 'J.R.R. Tolkien', description: 'Author of the book' })
  @IsString()
  @IsNotEmpty()
  author: string;

  @Prop({ required: true, unique: true })
  @ApiProperty({ example: '978-3-16-148410-0', description: 'International Standard Book Number (ISBN)' })
  @IsISBN()
  @IsNotEmpty()
  isbn: string;

  @Prop({ required: true })
  @ApiProperty({ example: 534, description: 'Total number of pages in the book' })
  @IsInt()
  @IsPositive()
  pages: number;

  @Prop({ required: true })
  @ApiProperty({ example: 5, description: 'Book rating on a scale from 1 to 5' })
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @ApiProperty({ example: '2024-07-12T10:00:00.000Z', description: 'Timestamp when the book was created' })
  createdAt: Date;

  @ApiProperty({ example: '2024-07-12T11:00:00.000Z', description: 'Timestamp of the last update to the book' })
  updatedAt: Date;
}

export const BookSchema = SchemaFactory.createForClass(Book);
