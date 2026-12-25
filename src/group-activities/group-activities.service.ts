import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateActivityDto, UpdateActivityDto } from './dto/activity.dto';

export interface GroupActivity {
  id: string;
  title: string;
  when: string;
  startAt?: Date | null;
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

  /** The soonest session that hasn't started yet, by `startAt`. Falls back
   * to creation order for rows with no `startAt` (legacy free-text `when`,
   * or an admin who hasn't set a time yet). A real 404 when there are none
   * at all — not an empty 200 body, which the app couldn't tell apart from
   * a broken response (caught while adding a proper empty state, 2026-12). */
  async next(): Promise<GroupActivity> {
    const upcoming = await this.prisma.groupActivity.findFirst({
      where: { startAt: { gte: new Date() } },
      orderBy: { startAt: 'asc' },
    });
    if (upcoming) return upcoming;
    const items = await this.list();
    if (items.length === 0) throw new NotFoundException('No group activity scheduled');
    return items[0];
  }

  async findOne(id: string): Promise<GroupActivity | null> {
    return this.prisma.groupActivity.findUnique({ where: { id } });
  }

  // --- Admin back-office CRUD (Activités) ---

  async create(dto: CreateActivityDto): Promise<GroupActivity> {
    return this.prisma.groupActivity.create({
      data: { ...dto, startAt: dto.startAt ? new Date(dto.startAt) : undefined },
    });
  }

  async update(id: string, dto: UpdateActivityDto): Promise<GroupActivity> {
    const existing = await this.prisma.groupActivity.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('No such activity');
    return this.prisma.groupActivity.update({
      where: { id },
      data: { ...dto, startAt: dto.startAt ? new Date(dto.startAt) : undefined },
    });
  }

  async delete(id: string): Promise<void> {
    const existing = await this.prisma.groupActivity.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('No such activity');
    await this.prisma.groupActivity.delete({ where: { id } });
  }
}
