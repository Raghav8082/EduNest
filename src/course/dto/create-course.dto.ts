import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateCourseDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  name!: string;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  level!: string;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  description!: string;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNumber()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  price!: number;
}
