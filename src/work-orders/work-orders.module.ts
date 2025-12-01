import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkOrder } from './entities/work-order.entity';
import { WorkOrderService } from './entities/work-order-service.entity';
import { WorkOrderPart } from './entities/work-order-part.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WorkOrder, WorkOrderService, WorkOrderPart])],
  exports: [TypeOrmModule],
})
export class WorkOrdersModule {}

