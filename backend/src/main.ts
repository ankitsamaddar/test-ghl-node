import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('BACKEND_PORT') || 3001;

  // Add cookie parser middleware
  app.use(cookieParser());

  const corsOrigins = configService.get<string>('CORS_ORIGINS')?.split(',') || [
    configService.get<string>('FRONTEND_URL') || 'http://localhost:3000',
    'http://127.0.0.1:3000',
  ];

  app.enableCors({
    origin: corsOrigins,
    credentials: true,
  });

  const options = new DocumentBuilder()
    .setTitle('GHL Integration API')
    .setDescription('The GHL Integration API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);

  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
  console.log(
    `Swagger documentation available at: http://localhost:${port}/docs`,
  );
}
bootstrap();
