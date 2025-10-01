import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';

export class LoginDto {
  @IsEmail() @MaxLength(160)
  email: string;

  @IsString() @MinLength(6) @MaxLength(64)
  password: string;
}
