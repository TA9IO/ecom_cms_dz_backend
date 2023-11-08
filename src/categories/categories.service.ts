import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { User } from 'src/users/entities/user.entity';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private readonly repo: Repository<Category>,
    @InjectDataSource() private dataSource: DataSource,
  ) { }


  async create(createCategoryDto: CreateCategoryDto, CurrentUser: User) {
    const category = this.repo.create(createCategoryDto);
    await this.repo.save(category);
    return category;
  }


  async findAllByStore(id: string, query) {
    console.log(query)
    const { page } = query;
    const perPage = 5; // Default items per page

    const skip = (page - 1) * perPage; // Calculate the number of items to skip
    const take = perPage; // Number of items to return per page

    // Query the database with pagination
    const [category, totalCount] = await Promise.all([
      this.repo
        .createQueryBuilder('category')
        .where('category.storeId = :id', { id })
        .skip(skip)
        .take(take)
        .orderBy("category.createdAt", "DESC")
        .getMany(),
      this.repo
        .createQueryBuilder('category')
        .where('category.storeId = :id', { id })
        .getCount(),
        
        
    ]);

    const pageCount = Math.ceil(totalCount / perPage);

    return { data: category, pageCount };
  }

  async findOne(id: string) {
    const category = await this.repo.findOneBy({
      id
    });
    if (!category) {
      return `Caretegory with ID ${id} not found`
    }
    return category
  }
  async categoryProductsCount(id: string) {
    const count = await this.dataSource
      .getRepository('products_categories')
      .count(
        {
          where: {
            categoryId: id
          }
        }
      )

    return count
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.repo.findOneBy({
      id: id // where id is your column name
    })

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    // Update the category with the new data from updateCategoryDto
    this.repo.merge(category, updateCategoryDto);
    const updatedCategory = await this.repo.save(category);

    return updatedCategory;
  }

  async remove(id: string) {
    const category = await this.repo.findOneBy({
      id: id // where id is your column name
    })

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    const deleteResult = await this.repo.delete(id);

    if (deleteResult.affected === 1) {
      return `Category with ID ${id} has been deleted`;
    } else {
      throw new InternalServerErrorException(`Failed to delete category with ID ${id}`);
    }
  }
}
