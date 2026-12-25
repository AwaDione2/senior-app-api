import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReminderDto } from './dto/reminder.dto';

export interface Reminder {
  id: string;
  userPhone: string;
  type: 'RendezVous' | 'Medicament' | 'Hydratation' | 'Etirement' | 'Priere' | 'Repas' | 'Autre';
  label: string;
  scheduledAt: Date;
  repeatDaily: boolean;
}

@Injectable()
export class RemindersService {
  constructor(private readonly prisma: PrismaService) {}

  list(phone: string): Promise<Reminder[]> {
    return this.prisma.reminder.findMany({
      where: { userPhone: phone },
      orderBy: { scheduledAt: 'asc' },
    }) as Promise<Reminder[]>;
  }

  create(phone: string, dto: CreateReminderDto): Promise<Reminder> {
    return this.prisma.reminder.create({
      data: {
        userPhone: phone,
        type: dto.type,
        label: dto.label,
        scheduledAt: new Date(dto.scheduledAt),
        repeatDaily: dto.repeatDaily ?? false,
      },
    }) as Promise<Reminder>;
  }

  async remove(phone: string, id: string): Promise<void> {
    const reminder = await this.prisma.reminder.findUnique({ where: { id } });
    if (!reminder) throw new NotFoundException('No such reminder');
    if (reminder.userPhone !== phone) {
      throw new ForbiddenException("Not your reminder");
    }
    await this.prisma.reminder.delete({ where: { id } });
  }
}
