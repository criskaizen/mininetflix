import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateEpisodioDto } from './dto/create-episodio.dto';
import { UpdateEpisodioDto } from './dto/update-episodio.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Series } from 'src/series/entities/series.entity';
import { Episodio } from './entities/episodio.entity';

@Injectable()
export class EpisodiosService {
  constructor(
    @InjectRepository(Series)
    private seriesRepository: Repository<Series>,
    @InjectRepository(Episodio)
    private episodiosRepository: Repository<Episodio>,
  ) {}

  async create(createEpisodioDto: CreateEpisodioDto) {
    const serie = await this.seriesRepository.findOneBy({
      id: createEpisodioDto.serieId,
    });
    if (!serie) {
      throw new BadRequestException('La serie no existe');
    }
    const nuevoEpisodio = this.episodiosRepository.create({
      ...createEpisodioDto,
      serie,
    });
    return this.episodiosRepository.save(nuevoEpisodio);
  }

  async findAll() {
    return this.episodiosRepository.find({ relations: ['serie'] });
  }

  async findOne(id: number) {
    return this.episodiosRepository.findOne({
      where: { id },
      relations: ['serie'],
    });
  }

  async update(id: number, updateEpisodioDto: UpdateEpisodioDto) {
    //evaluar si existe la serie
    const serie = await this.seriesRepository.findOneBy({
      id: updateEpisodioDto.serieId,
    });
    if (!serie) {
      throw new BadRequestException('La serie no existe');
    }
    //validar si existe el epsiodio
    const episodio = await this.episodiosRepository.findOneBy({ id });
    if (!episodio) {
      throw new BadRequestException('El episodio no existe');
    }
    const updatedEpisodio = { ...episodio, ...updateEpisodioDto };
    return this.episodiosRepository.save(updatedEpisodio);
  }

  async remove(id: number) {
    const episodio = await this.episodiosRepository.findOneBy({ id });
    if (!episodio) {
      throw new BadRequestException('El episodio no existe');
    }
    return this.episodiosRepository.softDelete(id);
  }
}
