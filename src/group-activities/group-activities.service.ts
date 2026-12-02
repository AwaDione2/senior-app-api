import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateActivityDto, UpdateActivityDto } from './dto/activity.dto';

export interface GroupActivity {
  id: string;
  title: string;
  when: string;
  tag: string;
  coach?: string | null;
  coachId?: string | null;
}

@Injectable()
export class GroupActivitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(): Promise<GroupActivity[]> {
    return this.prisma.groupActivity.findMany({ orderBy: { createdAt: 'asc' } });
  }

  async next(): Promise<GroupActivity> {
    const items = await this.list();
    return items[0];
  }

  async findOne(id: string): Promise<GroupActivity | null> {
    return this.prisma.groupActivity.findUnique({ where: { id } });
  }

  // --- Admin back-office CRUD (Activités) ---

  async create(dto: CreateActivityDto): Promise<GroupActivity> {
    return this.prisma.groupActivity.create({ data: dto });
  }

  async update(id: string, dto: UpdateActivityDto): Promise<GroupActivity> {
    const existing = await this.prisma.groupActivity.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('No such activity');
    return this.prisma.groupActivity.update({ where: { id }, data: dto });
  }

  async delete(id: string): Promise<void> {
    const existing = await this.prisma.groupActivity.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('No such activity');
    await this.prisma.groupActivity.delete({ where: { id } });
  }
}
