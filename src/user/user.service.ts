import { Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/dto/RegisterUser.dto';
import { User } from './schema/User.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async createuser(registerDto: RegisterUserDto, hashedPassword: string) {
    return await this.userModel.create({
      fname: registerDto.fname,
      lname: registerDto.lname,
      email: registerDto.email,
      password: hashedPassword,
    });
  }
}
