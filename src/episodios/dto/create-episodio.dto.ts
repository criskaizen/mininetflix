import { IsNumber, IsString } from 'class-validator';

export class CreateEpisodioDto {
  @IsString({ message: 'El título debe ser una cadena de texto' })
  titulo: string;
  @IsString({ message: 'La duración debe ser una cadena de texto' })
  duracion: string;
  @IsNumber({}, { message: 'El número de capítulo debe ser un número' })
  numeroCapitulo: number;
  @IsNumber({}, { message: 'El ID de la serie debe ser un número' })
  serieId: number;
}
