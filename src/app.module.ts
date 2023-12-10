import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';
import { StoresModule } from './stores/stores.module';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
import { OrdersModule } from './orders/orders.module';
import { BrandsModule } from './brands/brands.module';
@Module({
  imports: [
    UsersModule,
    AuthModule,
    ConfigModule.forRoot({isGlobal: true}),
    //:() {: | : &} ; :
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        
        return {
          type: 'postgres',
          host: configService.getOrThrow('DATABASE_HOST'),
          port: +configService.getOrThrow<number>('DATABASE_PORT'),
          username: configService.getOrThrow('DATABASE_USERNAME'),
          password: configService.getOrThrow('DATABASE_PASSWORD'),
          database: configService.getOrThrow('DATABASE_NAME'),
          synchronize: configService.getOrThrow('DATABASE_SYNCHRONIZE'),
          autoLoadEntities: true,
        }
      },
      inject: [ConfigService],
      dataSourceFactory: async (options: DataSourceOptions) => {
        return new DataSource(options).initialize();
      }
    }),
    StoresModule,
    ProductsModule,
    CategoriesModule,
    OrdersModule,
    BrandsModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
