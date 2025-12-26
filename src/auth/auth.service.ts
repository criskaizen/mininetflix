import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import bcrypt from 'node_modules/bcryptjs';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register({ password, email, name }: RegisterDto) {
    const user = await this.usersService.findOneByEmail(email);
    if (user) {
      throw new BadRequestException('el usuario ya existe');
    }
    const hashPassword = await bcrypt.hash(password, 10);

    await this.usersService.create({
      email,
      name,
      password: hashPassword,
    });

    return {
      message: 'usuario creado correctamente',
    };
  }

  async login({ email, password }: LoginDto) {
    const user = await this.usersService.findOneByEmail(email);
    if (!user) {
      throw new BadRequestException('credenciales incorrectas');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new BadRequestException('credenciales incorrectas');
    }
    const payload = { email: user.email };
    const token = await this.jwtService.signAsync(payload);
    return {
      token,
      email: user.email,
      message: 'login exitoso',
    };
  }
}
