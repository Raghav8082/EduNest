/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import * as RegisterUserDto from 'src/dto/RegisterUser.dto';
import { LoginUserDto } from 'src/dto/LoginUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';
import { RolesGuard } from './auth.role.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authservice: AuthService,
    private readonly userService: UserService,
  ) {}

  @Post('register')
  async register(@Body() registerDto: RegisterUserDto.RegisterUserDto) {
    const token = await this.authservice.register(registerDto);
    return token;
  }
  @Post('login')
  async login(@Body() loginDto: LoginUserDto) {
    const token = await this.authservice.login(loginDto);
    return token;
  }
  @UseGuards(AuthGuard)
  @Get('profile')
  async getprofile(@Request() req) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const userId = req.user.sub;

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const user = await this.userService.findbyid(userId);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return {
      id: user?._id,
      fname: user?.fname,
      lname: user?.lname,
      email: user?.email,
    };
  }
}
