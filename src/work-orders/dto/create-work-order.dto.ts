import {
  IsString,
  IsEmail,
  IsOptional,
  IsEnum,
  IsDateString,
  IsNumber,
  IsObject,
  IsUUID,
  IsNotEmpty,
} from 'class-validator';
import { TicketPriority } from '../../common/enums/ticket-priority.enum';
import { BillingStatus } from '../../common/enums/billing-status.enum';

export class CreateWorkOrderDto {
  @IsString()
  summary: string;

  @IsEnum(TicketPriority)
  @IsOptional()
  priority?: TicketPriority;

  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @IsString()
  currency: string;

  @IsNumber()
  @IsOptional()
  exchangeRate?: number;

  @IsString()
  company: string;

  @IsString()
  contact: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  mobile?: string;

  @IsObject()
  @IsOptional()
  serviceAddress?: Record<string, any>;

  @IsObject()
  @IsOptional()
  billingAddress?: Record<string, any>;

  @IsString()
  @IsOptional()
  termsAndConditions?: string;

  @IsEnum(BillingStatus)
  @IsOptional()
  billingStatus?: BillingStatus;

  @IsUUID()
  @IsNotEmpty()
  ticketId: string;

  @IsUUID()
  @IsOptional()
  parentWorkOrderId?: string;

  @IsUUID()
  @IsOptional()
  requestId?: string;

  @IsString()
  createdBy: string;
}

