import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,         
    forbidNonWhitelisted: true,
    transform: true,
  }));

app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  const config = app.get(ConfigService);
  const prefix = config.get<string>('HTTP_PREFIX') ?? 'api';
  app.setGlobalPrefix(prefix);

  const port = parseInt(config.get<string>('HTTP_PORT') || (() => { 
  throw new Error("Err"); 
})());
  await app.listen(port);
  console.log(`✅ Server running on http://localhost:${port}/${prefix}`);
}
bootstrap();
