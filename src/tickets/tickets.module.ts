import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket } from './entities/ticket.entity';
import { TicketComment } from './entities/ticket-comment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ticket, TicketComment])],
  exports: [TypeOrmModule],
})
export class TicketsModule {}

