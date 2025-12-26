import { IsString } from 'class-validator';

export class CreateSeriesDto {
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  titulo: string;
  @IsString({ message: 'El género debe ser una cadena de texto' })
  genero: string;
  @IsString({ message: 'La sinopsis debe ser una cadena de texto' })
  sinopsis: string;
  @IsString({ message: 'La URL de portada debe ser una cadena de texto' })
  urlPortada: string;
}
