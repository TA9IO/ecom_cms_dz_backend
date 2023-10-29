// import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, Validate } from 'class-validator';
import { IsExist } from 'src/utils/validators/is-exists.validator';
import { Transform } from 'class-transformer';
// import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';

export class AuthEmailLoginDto {
  @Validate(IsExist, ['User'], {
    message: 'email Not Exists nigga',
  })
  email: string;

  @IsNotEmpty()
  password: string;
}
