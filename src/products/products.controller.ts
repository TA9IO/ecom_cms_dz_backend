import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseUUIDPipe, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CurrentUser } from 'src/users/decorators/current-user.decorators';
import { User } from 'src/users/entities/user.entity';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';


@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,

  ) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createProductDto: CreateProductDto, @CurrentUser() CurrentUser: User) {
    return this.productsService.create(createProductDto, CurrentUser);
  }

  // @Get('categories/:id')
  // findProductCategories(@Param('id', new ParseUUIDPipe()) id: string) {
  //   return this.productsService.findProductCategories(id);
  // }
  @Get(':id')
  findAll(@Query() query, @Param('id', new ParseUUIDPipe()) id: string) {
    const { page, search } = query;
    return this.productsService.findAllByStore(id, { page, search });
  }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.productsService.findOne(+id);
  // }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id', new ParseUUIDPipe()) id: string, @Body() updateCategoryDto: UpdateProductDto) {
    return this.productsService.update(id, updateCategoryDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('/:id')
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.productsService.remove(id);
  }
}
