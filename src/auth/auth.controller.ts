import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import * as RegisterUserDto from 'src/dto/RegisterUser.dto';

@Controller('auth')
export class AuthController {
  authservice: AuthService;

  constructor(authservice: AuthService) {
    this.authservice = authservice;
  }

  @Post('register')
  async register(@Body() registerDto: RegisterUserDto.RegisterUserDto) {
    const result = await this.authservice.register(registerDto);
    return result;
  }
}
