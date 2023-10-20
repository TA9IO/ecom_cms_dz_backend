import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Store } from './entities/store.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class StoresService {
  constructor(@InjectRepository(Store) private readonly repo: Repository<Store>) { }


  async create(createStoreDto: CreateStoreDto, CurrentUser: User) {

    const store = this.repo.create(createStoreDto);
    store.user = CurrentUser
    await this.repo.save(store);
    return store;

  }

  findAll(user: User): Promise<Store[]> {
    return this.repo
      .createQueryBuilder('store')
      .where('store.user = :userId', { userId: user.id })
      .getMany();
  }


  async findOneByUser(user: User, storeId: string): Promise<Store> {
    const store = this.repo
      .createQueryBuilder('store')
      .where('store.user = :userId', { userId: user.id })
      .andWhere('store.id = :storeId', { storeId })
      .getOne();

      return store;
    
  }

  update(id: number, _updateStoreDto: UpdateStoreDto) {
    return `This action updates a #${id} store`;
  }

  remove(id: number) {
    return `This action removes a #${id} store`;
  }
}
