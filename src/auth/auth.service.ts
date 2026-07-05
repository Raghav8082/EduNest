import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from 'src/dto/RegisterUser.dto';
import { hash } from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

  async register(registerDto: RegisterUserDto) {
    /*
    1. check if user already exist,
    2. hash password,
    3. save user in database
    */
    const hashedPassword = await hash(registerDto.password, 10);

    return this.userService.createuser(registerDto, hashedPassword);
  }
}
