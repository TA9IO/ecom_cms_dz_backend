import { Injectable , HttpException, HttpStatus} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';


@Injectable()
export class UsersService {

  constructor(@InjectRepository(User) private readonly repo: Repository<User>) { }
  
  async findOneWithEmail(email: string) {
    return await this.repo.findOne({ where: { email: email } });
    // const user = this.repo.create()
  }

  
  async create(createUserDto: CreateUserDto) {
    const user = this.repo.create(createUserDto);
    await this.repo.save(user);
    const { password, ...result } = user;
    return result;
  }
}
