import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateInterestsDto } from './dto/update-interests.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

export interface Profile {
  phone: string;
  fullName?: string | null;
  username?: string | null;
  country?: string | null;
  region?: string | null;
  locality?: string | null;
  ageRange?: string | null;
  education?: string | null;
  profession?: string | null;
  spiritualPractice?: string | null;
  interests: string[];
  topics: string[];
  coachId?: string | null;
  active: boolean;
}

/** Never select pinHash here — this is the shape returned to clients. */
const PROFILE_SELECT = {
  phone: true,
  fullName: true,
  username: true,
  country: true,
  region: true,
  locality: true,
  ageRange: true,
  education: true,
  profession: true,
  spiritualPractice: true,
  interests: true,
  topics: true,
  coachId: true,
  active: true,
};

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getOrCreate(phone: string): Promise<Profile> {
    return this.prisma.user.upsert({
      where: { phone },
      update: {},
      create: { phone },
      select: PROFILE_SELECT,
    });
  }

  /** Admin: GET /admin/users — every registered profile. */
  async list(): Promise<Profile[]> {
    return this.prisma.user.findMany({ select: PROFILE_SELECT, orderBy: { createdAt: 'asc' } });
  }

  /** Admin: a coach's "groupe" — every member assigned to them. */
  async listByCoach(coachId: string): Promise<Profile[]> {
    return this.prisma.user.findMany({
      where: { coachId },
      select: PROFILE_SELECT,
      orderBy: { createdAt: 'asc' },
    });
  }

  async assignCoach(phone: string, coachId: string | null): Promise<Profile> {
    await this.mustExist(phone);
    return this.prisma.user.update({ where: { phone }, data: { coachId }, select: PROFILE_SELECT });
  }

  async setActive(phone: string, active: boolean): Promise<Profile> {
    await this.mustExist(phone);
    return this.prisma.user.update({ where: { phone }, data: { active }, select: PROFILE_SELECT });
  }

  async update(phone: string, dto: UpdateProfileDto): Promise<Profile> {
    await this.mustExist(phone);
    return this.prisma.user.update({ where: { phone }, data: dto, select: PROFILE_SELECT });
  }

  async updateInterests(phone: string, dto: UpdateInterestsDto): Promise<Profile> {
    await this.mustExist(phone);
    return this.prisma.user.update({
      where: { phone },
      data: { interests: dto.interests, topics: dto.topics },
      select: PROFILE_SELECT,
    });
  }

  private async mustExist(phone: string): Promise<void> {
    const existing = await this.prisma.user.findUnique({ where: { phone } });
    if (!existing) {
      throw new NotFoundException('No profile for this account yet — register first');
    }
  }
}
