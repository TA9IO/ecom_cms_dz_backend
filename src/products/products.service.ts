import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly repo: Repository<Product>,
    @InjectDataSource() private dataSource: DataSource,
  ) { }


  async create(createProductDto: CreateProductDto, CurrentUser: User) {
    const product = this.repo.create(createProductDto);

    // product.categories = createProductDto.categories.map((cat) => {
    //   return {
    //     id: cat
    //   }
      
    // })
    try {
      await this.repo.save(product);
      return { product };
    } catch (error) {

      throw new BadRequestException("Something bad happened",)

    }
  }

  async findAllByStore(id: string, query: { page: number, search?: string }) {
    const { page, search } = query;
  
    const perPage = 5; // Default items per page
  
    const skip = (page - 1) * perPage; // Calculate the number of items to skip
    const take = perPage; // Number of items to return per page
  
  
    const whereCondition = search
      ? `products.name LIKE :search AND products.storeId = :id`
      : `products.storeId = :id`;
  
    // Query the database with pagination and search
    const [products, totalCount] = await Promise.all([
      // Query to get paginated products with categories and search
      this.repo
        .createQueryBuilder('products')
        .leftJoinAndSelect('products.categories', 'categories')
        .where(whereCondition, { id, search: `%${search}%` }) // Adjust the condition for search
        .skip(skip || 0)
        .take(take)
        .orderBy("products.createdAt", "DESC")
        .getMany(),
      
      // Query to get the total count of products with search
      this.repo
        .createQueryBuilder('products')
        .where(whereCondition, { id, search: `%${search}%` }) // Adjust the condition for search
        .getCount(),
    ]);
  
    // Calculate the number of pages
    const pageCount = Math.ceil(totalCount / perPage);
  
    // Return the result, including paginated products and page count
    return { data: products, pageCount };
  }
  

  // async findProductCategories(id: string) {
  //   const count = await this.repo
  //     .createQueryBuilder("products")
  //     .leftJoinAndSelect("products.categories", "category")
  //     .where("products.id = :id", { id })
  //     .getMany();
  //   return count
  // }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    const product = await this.repo.findOneBy({
      id: id // where id is your column name
    })

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    // Update the product with the new data from updateProductDto
    this.repo.merge(product, updateProductDto);
    const updatedProduct = await this.repo.save(product);

    return updatedProduct;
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
