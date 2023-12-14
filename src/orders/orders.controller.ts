import {
  Get,
  Post,
  Body,
  Patch,
  Query,
  Param,
  Delete,
  UseGuards,
  Controller,
  ParseEnumPipe,
  ParseUUIDPipe,
  ParseIntPipe,
  ParseArrayPipe,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { OrderStatus } from './entities/order.entity';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }
  
  @Get('/summary')
  async getOrdersSummary (@Query("store") store: string): Promise<any> {
    return this.ordersService.getOrdersSummary(store);
  }
  @Get('/counts')
  async getOrderCountsByMonth(@Query("store") store: string): Promise<any> {
    return this.ordersService.getOrderCountsByMonth(store);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findAll(
    @Query("status", new ParseArrayPipe({ items: String, optional: true })) statuses: string[],
    @Query("page", new ParseIntPipe({ optional: true })) page: number,
    @Param('id', new ParseUUIDPipe()) id: string)
  {
    return this.ordersService.findAllByStore(id, statuses, page);
  }


  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: number, @Body() updateOrderDto: UpdateOrderDto) {
    return this.ordersService.update(+id, updateOrderDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id', new ParseIntPipe()) id: string) {
    return this.ordersService.remove(+id);
  }
}
