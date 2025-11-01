import { Controller, Post, Body } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { Throttle, seconds } from '@nestjs/throttler'; // seconds() helper is optional

@Controller('leads')
export class LeadsController {
  constructor(private service: LeadsService) {}

  @Post()
  @Throttle({ default: { limit: 5, ttl: seconds(60) } }) // ✅ new API
  create(@Body() dto: CreateLeadDto) {
    return this.service.create(dto);
  }
}
