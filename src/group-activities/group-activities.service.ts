import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateActivityDto, UpdateActivityDto } from './dto/activity.dto';

export interface GroupActivity {
  id: string;
  title: string;
  when: string;
  tag: string;
  coach?: string;
  coachId?: string;
}

/**
 * Static schedule for now — matches Ecran4-RDV.dc.html. Swap for a real
 * repository (and the Admin back-office's activity scheduler) once
 * Postgres/Supabase is wired up.
 */
@Injectable()
export class GroupActivitiesService {
  private nextId = 4;
  private readonly items: GroupActivity[] = [
    {
      id: 'a1',
      title: 'Sport doux en groupe',
      when: "Aujourd'hui · 15h00",
      tag: 'Sport',
      coach: 'Coach Fatou Sow',
      coachId: 'co1',
    },
    {
      id: 'a2',
      title: "Forum d'échange : Mariage & transmission",
      when: "Aujourd'hui · 17h00",
      tag: 'Social',
    },
    {
      id: 'a3',
      title: "Partage d'expérience : commerce & entrepreneuriat",
      when: 'Demain · 10h00',
      tag: 'Commerce',
      coach: 'Coach Moussa Ndiaye',
      coachId: 'co2',
    },
  ];

  list(): GroupActivity[] {
    return this.items;
  }

  next(): GroupActivity {
    return this.items[0];
  }

  // --- Admin back-office CRUD (Activités) ---

  create(dto: CreateActivityDto): GroupActivity {
    const item: GroupActivity = { id: `a${this.nextId++}`, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: string, dto: UpdateActivityDto): GroupActivity {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) throw new NotFoundException('No such activity');
    this.items[index] = { ...this.items[index], ...dto };
    return this.items[index];
  }

  delete(id: string): void {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) throw new NotFoundException('No such activity');
    this.items.splice(index, 1);
  }
}
