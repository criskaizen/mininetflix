import { IsString } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Name debe ser string' })
  name: string;
  @IsString({ message: 'Email debe ser string' })
  email: string;
  @IsString({ message: 'Password debe ser string' })
  password: string;
}
