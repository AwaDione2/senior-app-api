import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { CreateCoachDto, UpdateCoachDto } from './dto/coach.dto';

export interface Coach {
  id: string;
  fullName: string;
  phone?: string | null;
  bio?: string | null;
}

/**
 * A coach's "groupe" (Groupes in the back-office) isn't stored here: it's
 * every user whose Profile.coachId equals this id (see
 * UsersService.listByCoach).
 */
@Injectable()
export class CoachesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
  ) {}

  async list(): Promise<Coach[]> {
    return this.prisma.coach.findMany({ orderBy: { createdAt: 'asc' } });
  }

  async get(id: string): Promise<Coach> {
    const coach = await this.prisma.coach.findUnique({ where: { id } });
    if (!coach) throw new NotFoundException('No such coach');
    return coach;
  }

  async members(id: string) {
    await this.get(id); // 404s if the coach doesn't exist
    return this.usersService.listByCoach(id);
  }

  async create(dto: CreateCoachDto): Promise<Coach> {
    return this.prisma.coach.create({ data: dto });
  }

  async update(id: string, dto: UpdateCoachDto): Promise<Coach> {
    await this.get(id);
    return this.prisma.coach.update({ where: { id }, data: dto });
  }

  async delete(id: string): Promise<void> {
    await this.get(id);
    await this.prisma.coach.delete({ where: { id } });
  }
}
