import { Injectable , HttpException, HttpStatus} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

  constructor(@InjectRepository(User) private readonly repo: Repository<User>) { }


  async create(createUsereDto: CreateUserDto) {
    const user = this.repo.create(createUsereDto);
    await this.repo.save(user)
    return user;
  }

  findAll() {
    return this.repo.find()
  }

  async findOne(id: string) {
  
    try {
      const user = await this.repo.findOneBy({id});  
      return user
    } catch (error) {
      throw new HttpException({
        status: HttpStatus.FORBIDDEN,
        error: 'This is a custom message',
      }, HttpStatus.FORBIDDEN, {
        cause: error
      });
    }
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
