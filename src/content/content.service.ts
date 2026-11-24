import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateContentDto, UpdateContentDto } from './dto/content.dto';

export interface ContentItem {
  id: string;
  title: string;
  format: 'Audio' | 'Article' | 'Programme';
  length: string;
  tags: string[];
}

/**
 * Static library for now — swap for a real repository (and the Admin
 * back-office CRUD) once Postgres/Supabase is wired up.
 */
@Injectable()
export class ContentService {
  constructor(private readonly usersService: UsersService) {}

  private nextId = 7;
  private readonly items: ContentItem[] = [
    {
      id: 'c1',
      title: '10 minutes d\'étirements chaque matin',
      format: 'Audio',
      length: '10 min',
      tags: ['Santé'],
    },
    {
      id: 'c2',
      title: 'Club lecture : les classiques sénégalais',
      format: 'Programme',
      length: '4 semaines',
      tags: ['Lecture'],
    },
    {
      id: 'c3',
      title: 'Le jardin potager, pas à pas',
      format: 'Article',
      length: '6 min',
      tags: ['Jardinage'],
    },
    {
      id: 'c4',
      title: 'Préparer un voyage en toute sérénité',
      format: 'Audio',
      length: '15 min',
      tags: ['Voyage'],
    },
    {
      id: 'c5',
      title: 'Les bases du commerce en ligne',
      format: 'Article',
      length: '8 min',
      tags: ['Commerce'],
    },
    {
      id: 'c6',
      title: 'Rester informé sans se fatiguer',
      format: 'Audio',
      length: '12 min',
      tags: ['Informations'],
    },
  ];

  /** Ranked by affinity score (shared tags with the profile) when `phone` is known — see "Personnalisation du contenu" in the technical proposal doc. */
  list(phone?: string): ContentItem[] {
    if (!phone) return this.items;
    const profile = this.usersService.getOrCreate(phone);
    const profileTags = new Set([...(profile.interests ?? []), ...(profile.topics ?? [])]);
    if (profileTags.size === 0) return this.items;

    return [...this.items].sort((a, b) => {
      const scoreA = a.tags.filter((t) => profileTags.has(t)).length;
      const scoreB = b.tags.filter((t) => profileTags.has(t)).length;
      return scoreB - scoreA;
    });
  }

  // --- Admin back-office CRUD (Contenus) ---

  create(dto: CreateContentDto): ContentItem {
    const item: ContentItem = { id: `c${this.nextId++}`, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: string, dto: UpdateContentDto): ContentItem {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) throw new NotFoundException('No such content item');
    this.items[index] = { ...this.items[index], ...dto };
    return this.items[index];
  }

  delete(id: string): void {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) throw new NotFoundException('No such content item');
    this.items.splice(index, 1);
  }
}
