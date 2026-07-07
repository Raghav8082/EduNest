/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsEmail, IsString } from 'class-validator';

export class RegisterUserDto {
  @IsString()
  fname!: string;

  @IsString()
  lname!: string;

  @IsEmail()
  email!: string;

  @IsString()
  password!: string;
}
