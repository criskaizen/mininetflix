import { Injectable } from '@nestjs/common';
import { CreateSeriesDto } from './dto/create-series.dto';
import { UpdateSeriesDto } from './dto/update-series.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Series } from './entities/series.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Series)
    private seriesRepository: Repository<Series>,
  ) {}
  async create(createSeriesDto: CreateSeriesDto) {
    const newSerie = this.seriesRepository.create(createSeriesDto);
    return await this.seriesRepository.save(newSerie);
  }

  async findAll() {
    return await this.seriesRepository.find();
  }

  async findOne(id: number) {
    return await this.seriesRepository.findOneBy({ id });
  }

  async update(id: number, updateSeriesDto: UpdateSeriesDto) {
    await this.seriesRepository.update(id, updateSeriesDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return await this.seriesRepository.softDelete(id);
  }
}
