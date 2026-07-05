import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { UserRole } from '../user.types';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({ required: true })
  fname!: string;

  @Prop({ required: true })
  lname!: string;

  @Prop({ required: true, unique: true })
  email!: string;
  @Prop({ required: true })
  password!: string;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  @Prop({ default: UserRole.Student })
  role!: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(User);
