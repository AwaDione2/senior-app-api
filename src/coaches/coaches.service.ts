import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateCoachDto, UpdateCoachDto } from './dto/coach.dto';

export interface Coach {
  id: string;
  fullName: string;
  phone?: string;
  bio?: string;
}

/**
 * In-memory for now — see "Déploiement et stockage" in the technical
 * proposal doc. A coach's "groupe" (Groupes in the back-office) isn't
 * stored here: it's every user whose Profile.coachId equals this id
 * (see UsersService.listByCoach).
 */
@Injectable()
export class CoachesService {
  constructor(private readonly usersService: UsersService) {}

  private nextId = 3; // co1/co2 are pre-seeded below — never start here
  private readonly coaches = new Map<string, Coach>([
    ['co1', { id: 'co1', fullName: 'Fatou Sow', phone: '+221770000001', bio: 'Sport et bien-être' }],
    ['co2', { id: 'co2', fullName: 'Moussa Ndiaye', phone: '+221770000002', bio: 'Commerce et entrepreneuriat' }],
  ]);

  list(): Coach[] {
    return [...this.coaches.values()];
  }

  get(id: string): Coach {
    const coach = this.coaches.get(id);
    if (!coach) throw new NotFoundException('No such coach');
    return coach;
  }

  members(id: string) {
    this.get(id); // 404s if the coach doesn't exist
    return this.usersService.listByCoach(id);
  }

  create(dto: CreateCoachDto): Coach {
    const id = `co${this.nextId++}`;
    const coach: Coach = { id, ...dto };
    this.coaches.set(id, coach);
    return coach;
  }

  update(id: string, dto: UpdateCoachDto): Coach {
    const updated = { ...this.get(id), ...dto };
    this.coaches.set(id, updated);
    return updated;
  }

  delete(id: string): void {
    this.get(id);
    this.coaches.delete(id);
  }
}
