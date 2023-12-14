import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Brand } from './entities/brand.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BrandsService {
  constructor(
    @InjectRepository(Brand) private readonly repo: Repository<Brand>,
  ) { }

  async create(createBrandDto: CreateBrandDto) {
    const product = this.repo.create(createBrandDto);
    try {
      await this.repo.save(product);
      return { product };
    } catch (error) {

      throw new BadRequestException("Something bad happened",)

    }
  }

  async findAllByStore(id: string, query) {
    console.log(query)
    const { page } = query;
    const perPage = 5; // Default items per page 

    const skip = (page - 1) * perPage; // Calculate the number of items to skip
    const take = perPage; // Number of items to return per page

    // Query the database with pagination
    const [brand, totalCount] = await Promise.all([
      this.repo
        .createQueryBuilder('brand')
        .where('brand.storeId = :id', { id })
        .skip(skip || 0)
        .take(take)
        .orderBy("brand.createdAt", "DESC")
        .getMany(),
      this.repo
        .createQueryBuilder('brand')
        .where('brand.storeId = :id', { id })
        .getCount(),
        
        
    ]);

    const pageCount = Math.ceil(totalCount / perPage);

    return { data: brand, pageCount };
  }

  async update(id: number,  updateBrandDto: UpdateBrandDto) {
    const brand = await this.repo.findOneBy({
      id: id // where id is your column name
    })

    if (!brand) {
      throw new NotFoundException(`Brand with ID ${id} not found`);
    }

    // Update the brand with the new data from UpdatebrandDto
    this.repo.merge(brand, updateBrandDto);
    const updatedBrand = await this.repo.save(brand);

    return updatedBrand;
  }

  async remove(id: number) {
    const brand = await this.repo.findOneBy({
      id: id // where id is your column name
    })

    if (!brand) {
      throw new NotFoundException(`brand with ID ${id} not found`);
    }

    const deleteResult = await this.repo.delete(id);

    if (deleteResult.affected === 1) {
      return brand
    } else {
    return deleteResult
    }
  }
}

