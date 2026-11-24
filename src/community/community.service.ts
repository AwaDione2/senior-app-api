import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreatePostDto } from './dto/create-post.dto';

export type PostStatus = 'pending' | 'published' | 'rejected';

export interface Post {
  id: string;
  authorPhone: string;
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
  activityId?: string;
}

/**
 * In-memory for now — matches Ecran5-Forum.dc.html. Every post starts
 * `pending`: see the moderation diagram in the technical proposal doc
 * (filtre auto → revue du coach → publiée/refusée). Moderation.service.ts
 * is what moves a post to `published`/`rejected`.
 */
@Injectable()
export class CommunityService {
  constructor(private readonly usersService: UsersService) {}

  private nextId = 4;
  private readonly posts: Post[] = [
    {
      id: 'p1',
      authorPhone: '',
      authorUsername: 'Ibrahima F.',
      title: "Comment j'ai lancé mon commerce à 65 ans",
      format: 'Texte',
      tag: 'Commerce',
      status: 'published',
      repliesCount: 12,
      reportCount: 0,
    },
    {
      id: 'p2',
      authorPhone: '',
      authorUsername: 'Awa S.',
      title: 'Mon jardin ce matin, après l\'arrosage',
      format: 'Photo',
      tag: 'Bien-être',
      status: 'published',
      repliesCount: 15,
      reportCount: 0,
    },
    {
      id: 'p3',
      authorPhone: '',
      authorUsername: 'Fatou S.',
      title: 'Préparer un mariage sans stress',
      format: 'Audio',
      tag: 'Mariage',
      status: 'published',
      repliesCount: 20,
      reportCount: 0,
    },
  ];

  /** Published posts for everyone, plus the caller's own posts of any
   *  status — optionally scoped to one activity's thread instead of the
   *  general Forum. */
  list(phone?: string, activityId?: string): Post[] {
    return this.posts.filter(
      (p) =>
        (p.status === 'published' || p.authorPhone === phone) &&
        (activityId === undefined || p.activityId === activityId),
    );
  }

  create(phone: string, dto: CreatePostDto): Post {
    const profile = this.usersService.getOrCreate(phone);
    const post: Post = {
      id: `p${this.nextId++}`,
      authorPhone: phone,
      authorUsername: profile.username || 'Anonyme',
      title: dto.title,
      format: dto.format,
      tag: dto.tag,
      status: 'pending',
      repliesCount: 0,
      reportCount: 0,
      activityId: dto.activityId,
    };
    this.posts.push(post);
    return post;
  }

  report(id: string): Post {
    const post = this.posts.find((p) => p.id === id);
    if (!post) throw new NotFoundException('No such post');
    post.reportCount += 1;
    return post;
  }

  // Used by ModerationService — see moderation.service.ts.
  all(): Post[] {
    return this.posts;
  }

  setStatus(id: string, status: PostStatus): Post {
    const post = this.posts.find((p) => p.id === id);
    if (!post) throw new NotFoundException('No such post');
    post.status = status;
    return post;
  }
}
