import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { UseGuards } from '@nestjs/common/decorators';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { CurrentUser } from 'src/users/decorators/current-user.decorators';
import { User } from 'src/users/entities/user.entity';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import {ParseUUIDPipe} from '@nestjs/common/pipes'
@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: StoresService) {}
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createStoreDto: CreateStoreDto, @CurrentUser() CurrentUser: User) {
    return this.storesService.create(createStoreDto, CurrentUser);
  }
  
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@CurrentUser() user: User) {
  // Get the user from the request object (provided by your authentication guard)
  return this.storesService.findAll(user);
  }
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id', new ParseUUIDPipe()) storeId: string,  @CurrentUser() user: User) {
    const store = await this.storesService.findOneByUser(user, storeId);
    if (!store) {
      throw new NotFoundException();

    }
    return store
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStoreDto: UpdateStoreDto) {
    return this.storesService.update(+id, updateStoreDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.storesService.remove(+id);
  }
}
