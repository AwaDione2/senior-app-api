import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { CreateContentDto, UpdateContentDto } from './dto/content.dto';

export interface ContentStep {
  title: string;
  description: string;
  /** Programme/"Club lecture" steps only — the book this week proposes. */
  author?: string;
  /** Whether `freeUrl` points to a legally free (public-domain) full text. */
  freeAvailable?: boolean;
  /** Relative path served by this API (e.g. "/books/candide.pdf") or an absolute URL. */
  freeUrl?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  format: 'Audio' | 'Article' | 'Programme';
  length: string;
  tags: string[];
  /** Article only — plain text / simple markdown body. */
  body?: string | null;
  /** Audio only — hosted file URL. */
  audioUrl?: string | null;
  /** Audio only — an external demo video (e.g. YouTube), linked not hosted. */
  videoUrl?: string | null;
  /** Programme only — the weekly/step-by-step plan. */
  steps?: ContentStep[] | null;
}

/** Reserved tag for "Ma radio du jour" entries (see [[todayDigest]]) — kept
 * out of the regular content list so the day's digest only ever shows on
 * its own dedicated card, never duplicated in "Quelques contenus à
 * découvrir". Admins tag a normal Audio ContentItem with this from the
 * existing back-office content form; no new admin UI needed. */
export const DIGEST_TAG = 'Radio du jour';

@Injectable()
export class ContentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
  ) {}

  /** Ranked by affinity score (shared tags with the profile) when `phone` is known — see "Personnalisation du contenu" in the technical proposal doc. */
  async list(phone?: string): Promise<ContentItem[]> {
    const items = (await this.prisma.contentItem.findMany({
      where: { NOT: { tags: { has: DIGEST_TAG } } },
      orderBy: { createdAt: 'asc' },
    })) as ContentItem[];
    if (!phone) return items;

    const profile = await this.usersService.getOrCreate(phone);
    const profileTags = new Set([...(profile.interests ?? []), ...(profile.topics ?? [])]);
    if (profileTags.size === 0) return items;

    return [...items].sort((a, b) => {
      const scoreA = a.tags.filter((t) => profileTags.has(t)).length;
      const scoreB = b.tags.filter((t) => profileTags.has(t)).length;
      return scoreB - scoreA;
    });
  }

  async findOne(id: string): Promise<ContentItem> {
    const item = await this.prisma.contentItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('No such content item');
    return item as ContentItem;
  }

  /** "Ma radio du jour" — the digest recorded *today*, or null if nobody
   * has uploaded one yet. Never falls back to yesterday's recording: a
   * stale digest shown as today's would misrepresent what's actually
   * new, the same honesty rule already applied to the activity badge. */
  async todayDigest(): Promise<ContentItem | null> {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const item = await this.prisma.contentItem.findFirst({
      where: { tags: { has: DIGEST_TAG }, createdAt: { gte: startOfDay } },
      orderBy: { createdAt: 'desc' },
    });
    return item as ContentItem | null;
  }

  // --- Admin back-office CRUD (Contenus) ---

  async create(dto: CreateContentDto): Promise<ContentItem> {
    return this.prisma.contentItem.create({
      data: { ...dto, steps: dto.steps as object[] | undefined },
    }) as Promise<ContentItem>;
  }

  async update(id: string, dto: UpdateContentDto): Promise<ContentItem> {
    await this.findOne(id);
    return this.prisma.contentItem.update({
      where: { id },
      data: { ...dto, steps: dto.steps as object[] | undefined },
    }) as Promise<ContentItem>;
  }

  async delete(id: string): Promise<void> {
    await this.findOne(id);
    await this.prisma.contentItem.delete({ where: { id } });
  }
}
