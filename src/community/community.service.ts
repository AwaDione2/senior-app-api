import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { CreatePostDto } from './dto/create-post.dto';

export type PostStatus = 'pending' | 'published' | 'rejected';

export interface Post {
  id: string;
  authorPhone: string | null;
  authorUsername: string;
  title: string;
  format: 'Texte' | 'Photo' | 'Audio';
  tag: string;
  status: PostStatus;
  repliesCount: number;
  reportCount: number;
  /** Set when this post was shared from a specific activity's own
   *  discussion thread, rather than the general Forum — see
   *  "espace par activité" in the technical proposal doc. Posts still
   *  go through the exact same moderation queue either way. */
  activityId?: string | null;
}

@Injectable()
export class CommunityService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
  ) {}

  /** Published posts for everyone, plus the caller's own posts of any
   *  status — optionally scoped to one activity's thread instead of the
   *  general Forum. */
  async list(phone?: string, activityId?: string): Promise<Post[]> {
    const visibility = phone
      ? [{ status: 'published' as const }, { authorPhone: phone }]
      : [{ status: 'published' as const }];
    return this.prisma.post.findMany({
      where: {
        OR: visibility,
        ...(activityId === undefined ? {} : { activityId }),
      },
      orderBy: { createdAt: 'asc' },
    }) as Promise<Post[]>;
  }

  async create(phone: string, dto: CreatePostDto): Promise<Post> {
    const profile = await this.usersService.getOrCreate(phone);
    return this.prisma.post.create({
      data: {
        authorPhone: phone,
        authorUsername: profile.username || 'Anonyme',
        title: dto.title,
        format: dto.format,
        tag: dto.tag,
        status: 'pending',
        activityId: dto.activityId,
      },
    }) as Promise<Post>;
  }

  async report(id: string): Promise<Post> {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('No such post');
    return this.prisma.post.update({
      where: { id },
      data: { reportCount: { increment: 1 } },
    }) as Promise<Post>;
  }

  // Used by ModerationService — see moderation.service.ts.
  async all(): Promise<Post[]> {
    return this.prisma.post.findMany({ orderBy: { createdAt: 'asc' } }) as Promise<Post[]>;
  }

  async setStatus(id: string, status: PostStatus): Promise<Post> {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('No such post');
    return this.prisma.post.update({ where: { id }, data: { status } }) as Promise<Post>;
  }
}
