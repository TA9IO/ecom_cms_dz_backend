import { Body, Controller, Post, Request, UseGuards, Get } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { AuthService } from './auth.service';
import { AuthEmailLoginDto } from './dto/auth-email-login.dto';
import { AuthRegisterLoginDto } from './dto/auth-register-login.dto';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';


@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UsersService
  ) { }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Body() authEmailLoginDto: AuthEmailLoginDto, @Request() req) {
  console.log('DTO', authEmailLoginDto);
  console.log("body", req.body);
  console.log("user", req.user);
    return await this.authService.login(req.user);

  }
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  @Post('register')
  async registerUser(@Body() createUserDto: AuthRegisterLoginDto) {
    return await this.authService.register(createUserDto);
  }


}
