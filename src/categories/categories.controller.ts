import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { Query, UseGuards } from '@nestjs/common/decorators';
import { CurrentUser } from 'src/users/decorators/current-user.decorators';
import { User } from 'src/users/entities/user.entity';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createCategoryDto: CreateCategoryDto, @CurrentUser() CurrentUser: User) {
    return this.categoriesService.create(createCategoryDto, CurrentUser);
  }


  @Get('/category/:id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.categoriesService.categoryProductsCount(id);
  }
  @Get(':id')
  findAll(@Query() query, @Param('id', new ParseUUIDPipe()) id: string) {
    return this.categoriesService.findAllByStore(id, query);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id', new ParseUUIDPipe()) id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return this.categoriesService.update(id, updateCategoryDto);
  }
  @UseGuards(JwtAuthGuard)
  @Delete('/:id')
  remove(@Param('id', new ParseUUIDPipe()) id: string, @Body() body) {
  console.log(body)
    return this.categoriesService.remove(id);
  }
}
