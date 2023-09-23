import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/users/entities/user.entity';
import { AuthRegisterLoginDto } from './dto/auth-register-login.dto';
@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private jwtService: JwtService
  ) { }
    
  
  /*  validate a user's credentials during the login process. */
  async validateUser(email: string, password: string) {
    const user = await this.usersService.findOneWithEmail(email)
    if (user && (await compare(password, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

/**
 * generates and returns an access token using the provided user information.

 * @returns An object is being returned with a property "access_token" which contains the signed JWT
 * token.
 */
  async login(user: User) {
    const payload = { username: user.username, id: user.id, };
    return {
      access_token: this.jwtService.sign(payload),
      refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' }),
    };
  }

/**
 * asynchronously creates a new user by calling the create method of the
 * usersService with the provided authRegisterLoginDto object.
 * @param {AuthRegisterLoginDto} authRegisterLoginDto - The `authRegisterLoginDto` parameter is an
 * object that contains the data needed to register a user.
 */

  async register(authRegisterLoginDto: AuthRegisterLoginDto): Promise<void> {
    await this.usersService.create({
      ...authRegisterLoginDto
    });
  }






}
