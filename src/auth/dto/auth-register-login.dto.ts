// import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength, Validate } from 'class-validator';
import { IsNotExist } from 'src/utils/validators/is-not-exists.validator';
import { Transform } from 'class-transformer';
// import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';

export class AuthRegisterLoginDto {
//   @ApiProperty({ example: 'test1@example.com' })
//   @Transform(lowerCaseTransformer)
  @Validate(IsNotExist, ['User'], {
    message: 'email Already Exists',
  })
  @IsEmail()
  email: string;

//   @ApiProperty()
  @MinLength(6)
  password: string;

//   @ApiProperty({ example: 'John' })
  @IsNotEmpty()
  username: string;

// //   @ApiProperty({ example: 'Doe' })
//   @IsNotEmpty()
//   lastName: string;
}
