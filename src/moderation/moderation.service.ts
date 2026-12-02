import { Injectable } from '@nestjs/common';
import { CommunityService } from '../community/community.service';

/** Powers the back-office "File de modération" screen (see the technical proposal doc). */
@Injectable()
export class ModerationService {
  constructor(private readonly communityService: CommunityService) {}

  async queue() {
    const posts = await this.communityService.all();
    return posts.filter((p) => p.status === 'pending');
  }

  decide(id: string, approve: boolean) {
    return this.communityService.setStatus(id, approve ? 'published' : 'rejected');
  }
}
