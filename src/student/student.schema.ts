import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type StudentSchemaType = Student & Document;
@Schema({ timestamps: true })
export class Student {
  @Prop({ required: true })
  name: string;
  @Prop({ required: true })
  age: number;
}

export const StudentSchema = SchemaFactory.createForClass(Student);
