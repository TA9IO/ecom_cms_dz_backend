import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class ProductsService {
  constructor(@InjectRepository(Product) private readonly repo: Repository<Product>) { }

  
  async create(createProductDto: CreateProductDto, CurrentUser: User) {
    const product = this.repo.create(createProductDto);
    // Iterate through the array of category UUIDs
    //@ts-ignore
    product.categories = createProductDto.categories.map((cat) => {
      return {
        id: cat
      }
    })
    try {
      await this.repo.save(product);
      return {product};
    } catch (error) {
      
      throw  new BadRequestException("Something bad happened",)
      
    }
  }

  async findAllByStore(id: string) {
    const store = this.repo
      .createQueryBuilder('products')
      .where('products.storeId = :id', { id })
      .getMany();

      return store;
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
