import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Part } from './entities/part.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Part])],
  exports: [TypeOrmModule],
})
export class PartsModule {}

