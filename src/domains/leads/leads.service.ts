import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/prisma/prisma.service';
import { CreateLeadDto } from './dto/create-lead.dto';

@Injectable()
export class LeadsService {
  constructor(private db: PrismaService) {}

  async create(dto: CreateLeadDto) {
    const recent = await this.db.lead.findFirst({
      where: { phone: dto.phone, city: dto.city, createdAt: { gte: new Date(Date.now()-72*3600*1000) } },
    });
    if (recent) return recent;

    const showroom = await this.db.showroom.findFirst({ where: { city: dto.city, verified: true } });
    const lead = await this.db.lead.create({
      data: { ...dto, showroomId: showroom?.id ?? null, status: showroom ? 'ASSIGNED' : 'NEW' },
    });
    // TODO: enqueue notify job
    return lead;
  }
}
