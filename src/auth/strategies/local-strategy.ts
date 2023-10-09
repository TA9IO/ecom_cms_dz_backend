import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';

export class ForbiddenException extends UnauthorizedException {
  constructor() {
    super('user doues not exist');
  }
}

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super(
      { usernameField: 'email' }
    );
  }

  async validate(email: string, password: string) {
    const user = await this.authService.validateUser(email, password);
    if (!user && !user?.id) {
      throw new ForbiddenException();
    }
    return user;
  }
}
