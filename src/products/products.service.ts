import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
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

  async findAllByStore(id: string, query: {page: number}) {
    console.log(query)
    const { page } = query;
    const perPage = 5; // Default items per page

    const skip = (page - 1) * perPage; // Calculate the number of items to skip
    const take = perPage; // Number of items to return per page

    // Query the database with pagination
    const [products, totalCount] = await Promise.all([
      this.repo
        .createQueryBuilder('products')
        .where('products.storeId = :id', { id })
        .skip(skip)
        .take(take)
        .orderBy("products.createdAt", "DESC")
        .getMany(),
      this.repo
        .createQueryBuilder('products')
        .where('products.storeId = :id', { id })
        .getCount(),
        
        
    ]);

    const pageCount = Math.ceil(totalCount / perPage);

    return { data: products, pageCount };
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  async remove(id: string) {
    const product = await this.repo.findOneBy({
      id: id // where id is your column name
    })

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    const deleteResult = await this.repo.delete(id);

    if (deleteResult.affected === 1) {
      return product
    } else {
      throw new InternalServerErrorException(`Failed to delete product with ID ${id}`);
    }
  }
}
