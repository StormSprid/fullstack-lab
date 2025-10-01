import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './user.entity';
/**
 * Этот файл описывает модуль UsersModule — он объединяет всё,
 *  что относится к пользователям: контроллер, сервис, и доступ к сущности User через TypeORM.
 */
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
