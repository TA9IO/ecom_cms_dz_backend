import { Injectable, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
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

  async getCurrentUser(CurrentUser: User) {
  const {id} = CurrentUser
    const user = this.repo.findOne({
      where: {
        id
      }
    })
    return user
  }

  async create(createUserDto: CreateUserDto) {
    const user = this.repo.create(createUserDto);
    await this.repo.save(user);
    const { password, ...result } = user;
    return result;
  }

  async update(id, updateUserDto: UpdateUserDto) {
    // Check if the user with the given ID exists
    const existingUser = await this.repo.findOne({
      where: {
        id
      }
    });

    // If the user doesn't exist, throw a NotFoundException
    if (!existingUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Exclude password from the update if it is not provided in the DTO
    if (!updateUserDto.password) {
      delete existingUser.password;
    }

    // Merge the existing user with the data from updateUserDto
    this.repo.merge(existingUser, updateUserDto);

    // Save the changes
    const updatedUser = await this.repo.save(existingUser);

    // Return the updated user
    return updatedUser;
  }

}
