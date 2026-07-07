import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from 'src/dto/RegisterUser.dto';
import { compare, hash } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDto } from 'src/dto/LoginUser.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterUserDto) {
    /*
    1. check if user already exist,
    2. hash password,
    3. save user in database
    */
    const hashedPassword = await hash(registerDto.password, 10);

    const user = await this.userService.createuser(registerDto, hashedPassword);

    const payload = { sub: user._id };
    const token = await this.jwtService.signAsync(payload);
    console.log('token', token);
    return { Acess_Token: token };
  }

  async login(loginDto: LoginUserDto) {
    const user = await this.userService.findByEmail(loginDto.email);
    if (!user) {
      throw new Error('User not found');
    }
    const storedpassword = user.password;
    const isPasswordValid = await compare(loginDto.password, storedpassword);

    if (!isPasswordValid) {
      throw new Error('Invalid password');
    }
    const payload = { sub: user._id };
    const token = await this.jwtService.signAsync(payload);
    return { Acess_Token: token };
  }
}
