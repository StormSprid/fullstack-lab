import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';

export class RegisterDto {
  @IsString() @MinLength(2) @MaxLength(120)
  name: string;

  @IsEmail() @MaxLength(160)
  email: string;

  @IsString() @MinLength(6) @MaxLength(64)
  password: string;
}
