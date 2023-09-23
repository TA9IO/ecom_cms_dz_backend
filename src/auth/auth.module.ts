import { PassportModule } from '@nestjs/passport';
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { IsNotExist } from 'src/utils/validators/is-not-exists.validator';
import { IsExist } from 'src/utils/validators/is-exists.validator';
import { UsersModule } from 'src/users/users.module';

import { LocalStrategy } from './strategies/local-strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports:
    [
      UsersModule,
      PassportModule,
      JwtModule.registerAsync({
        useFactory: () => ({
        secret: process.env.JWT_SECRET,
        signOptions: { expiresIn: '3600s' },
        })
      }),
    ],

  controllers: [AuthController],
  providers: [AuthService, LocalStrategy,JwtStrategy, IsExist, IsNotExist],
})
export class AuthModule { }
