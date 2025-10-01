import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
/**
 * Этот файл описывает DTO для обновления пользователя. 
 * Он наследует все поля из CreateUserDto, 
 * но делает их необязательными с помощью PartialType.
 */
export class UpdateUserDto extends PartialType(CreateUserDto) {}
