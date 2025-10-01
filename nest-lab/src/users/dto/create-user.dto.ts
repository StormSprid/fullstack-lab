import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
/**
 * Этот файл описывает DTO 
 * для создания пользователя. 
 * Он нужен, чтобы валидировать входящие данные в NestJS и гарантировать, 
 * что в сервис попадут корректные поля.
 */
export class CreateUserDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name: string;

  @IsEmail()
  @MaxLength(160)
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  bio?: string;
}
