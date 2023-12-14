import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class OrdersService {

  constructor(
    @InjectRepository(Order) private readonly repo: Repository<Order>,
    @InjectDataSource() private dataSource: DataSource,
  ) { }

  async getOrdersSummary(store: string): Promise<any> {
    try {
      const ordersSummary = await this.repo
        .createQueryBuilder('order')
        .select('COUNT(*)', 'count')
        .addSelect('status')
        .where('order.store = :store', { store })
        .andWhere('order.status IN (:...statuses)', {
          statuses: [OrderStatus.ORDER_PLACED, OrderStatus.RETURNED, OrderStatus.DELIVERED],
        })
        .groupBy('order.status')
        .getRawMany();

      // The result will be an array of objects with count and status properties
      return ordersSummary;
    } catch (error) {
      // Handle errors
      console.error(error);
      throw new Error('Error fetching orders summary');
    }
  
  }


  async getOrderCountsByMonth(store: string): Promise<any> {
    // const id = "c05b2eca-ca28-49b3-951c-662323488e5e"
    const results = await this.repo
      .createQueryBuilder('order')
      .select('EXTRACT(MONTH FROM "createdAt") as month')
      .addSelect('COUNT(CASE WHEN order.status = :delivered THEN 1 END) as delivered')
      .addSelect('COUNT(CASE WHEN order.status = :returned THEN 1 END) as returned')
      .where('order.storeId = :store', { store })
      .andWhere('order.status IN (:delivered, :returned)', { delivered: 'DELIVERED', returned: 'RETURNED' })
      .groupBy('month')
      .getRawMany();

    return results
  }

  async create(createOrderDto: CreateOrderDto,) {

    const order = this.repo.create(createOrderDto);
    try {
      await this.repo.save(order);
      return { order };
    } catch (error) {

      throw new BadRequestException("Something bad happened",)
    }

  }

  async findAllByStore(id: string, statuses: string[], page: number) {
    const perPage = 5; // Default items per page

    const skip = (page - 1) * perPage; // Calculate the number of items to skip
    const take = perPage; // Number of items to return per page

    // Query the database with pagination
    const queryBuilder = this.repo.createQueryBuilder('order')
      .where('order.storeId = :id', { id });

    // Conditionally add the status filter
    if (statuses && statuses.length > 0) {
      queryBuilder.andWhere('order.status IN (:...statuses)', { statuses });
    }

    // Query the database with pagination
    const [orders, totalCount] = await Promise.all([
      queryBuilder
        .skip(skip || 0)
        .take(take)
        .leftJoinAndSelect("order.product", "products")
        .orderBy("order.createdAt", "DESC")
        .getMany(),
      queryBuilder
        .getCount(),
    ]);

    const pageCount = Math.ceil(totalCount / perPage);

    return { data: orders, pageCount };
  }


  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto) {
    const order = await this.repo.findOneBy({
      id: id // where id is your column name
    })

    if (!order) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    // Update the order with the new data from UpdateOrderDto
    this.repo.merge(order, updateOrderDto);
    const updatedProduct = await this.repo.save(order);

    return updatedProduct;
  }

  async remove(id: number) {
    const order = await this.repo.findOneBy({
      id: id // where id is your column name
    })

    if (!order) {
      throw new NotFoundException(`order with ID ${id} not found`);
    }

    const deleteResult = await this.repo.delete(id);

    if (deleteResult.affected === 1) {
      return order
    } else {
      return deleteResult
    }
  }
}
