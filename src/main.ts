import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { useContainer } from 'class-validator';

import helmet from 'helmet';
var whitelist = ['http://localhost:5173',];
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  useContainer(app.select(AppModule), { fallbackOnErrors: true });
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    
  }));

  app.use(helmet());
  app.enableCors({
    origin: ['http://localhost:5173'], // Replace with the actual origin of your React app
    credentials: true, // Allow credentials (cookies, headers, etc.)
  });

  
  await app.listen(3000);
}
bootstrap();
