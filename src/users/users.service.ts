import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateInterestsDto } from './dto/update-interests.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

export interface Profile {
  phone: string;
  fullName?: string;
  username?: string;
  country?: string;
  region?: string;
  locality?: string;
  ageRange?: string;
  education?: string;
  profession?: string;
  interests?: string[];
  topics?: string[];
  coachId?: string;
  active: boolean;
}

/**
 * In-memory for now — swap for a real repository once Postgres/Supabase
 * is wired up (see "Déploiement et stockage" in the technical proposal doc).
 */
@Injectable()
export class UsersService {
  private readonly profiles = new Map<string, Profile>();

  getOrCreate(phone: string): Profile {
    let profile = this.profiles.get(phone);
    if (!profile) {
      profile = { phone, active: true };
      this.profiles.set(phone, profile);
    }
    return profile;
  }

  /** Admin: GET /admin/users — every registered profile. */
  list(): Profile[] {
    return [...this.profiles.values()];
  }

  /** Admin: a coach's "groupe" — every member assigned to them. */
  listByCoach(coachId: string): Profile[] {
    return this.list().filter((p) => p.coachId === coachId);
  }

  assignCoach(phone: string, coachId: string | null): Profile {
    const existing = this.profiles.get(phone);
    if (!existing) {
      throw new NotFoundException('No profile for this account yet — register first');
    }
    const updated = { ...existing, coachId: coachId ?? undefined };
    this.profiles.set(phone, updated);
    return updated;
  }

  setActive(phone: string, active: boolean): Profile {
    const existing = this.profiles.get(phone);
    if (!existing) {
      throw new NotFoundException('No profile for this account yet — register first');
    }
    const updated = { ...existing, active };
    this.profiles.set(phone, updated);
    return updated;
  }

  update(phone: string, dto: UpdateProfileDto): Profile {
    const existing = this.profiles.get(phone);
    if (!existing) {
      throw new NotFoundException('No profile for this account yet — register first');
    }
    const updated = { ...existing, ...dto };
    this.profiles.set(phone, updated);
    return updated;
  }

  updateInterests(phone: string, dto: UpdateInterestsDto): Profile {
    const existing = this.profiles.get(phone);
    if (!existing) {
      throw new NotFoundException('No profile for this account yet — register first');
    }
    const updated = { ...existing, interests: dto.interests, topics: dto.topics };
    this.profiles.set(phone, updated);
    return updated;
  }
}
