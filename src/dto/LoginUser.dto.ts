/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsEmail, IsString } from 'class-validator';

export class LoginUserDto {
  @IsEmail()
  email!: string;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  password!: string;
}
