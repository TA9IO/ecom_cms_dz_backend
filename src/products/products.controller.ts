import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { LocalAuthGuard } from 'src/auth/guards/local-auth.guard';
import { CurrentUser } from 'src/users/decorators/current-user.decorators';
import { User } from 'src/users/entities/user.entity';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CategoriesService } from 'src/categories/categories.service';
import { ParseIntPipe } from '@nestjs/common';
@Controller('products')
export class ProductsController {
  constructor(
  private readonly productsService: ProductsService,
  private readonly categoriesService: CategoriesService
  
  ) {}
  
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createProductDto: CreateProductDto,  categories,  @CurrentUser() CurrentUser: User) {

      
      return this.productsService.create(createProductDto, CurrentUser);

  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
