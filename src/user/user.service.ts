import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/dto/RegisterUser.dto';
import { User } from './schema/User.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserService {
  async findByEmail(email: string) {
    return this.userModel.findOne({ email }).exec();
  }

  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async createuser(registerDto: RegisterUserDto, hashedPassword: string) {
    try {
      return await this.userModel.create({
        fname: registerDto.fname,
        lname: registerDto.lname,
        email: registerDto.email,
        password: hashedPassword,
      });
    } catch (err) {
      console.log(err);
      throw new ConflictException('User with this email already exists');
    }
  }

  async findbyid(id: string) {
    return await this.userModel.findOne({ _id: id });
  }
}
