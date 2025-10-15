import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// hum is line ki jaga ye line b likh skte hai
// export class classnameayegayaha extends Document


// ye yaha userSchemaType ka mtlb hai k hmara ye model hai or 
export type UserSchemaType = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;
  @Prop()
  email?: string;
  @Prop({ required: true })
  password: number;
}

// ye neeche jo export kia h iska mtlb h k jo mene student k name
// se class bnayi h wo me mongodb schema me convert kr rha hn

export const UserSchema = SchemaFactory.createForClass(User);
