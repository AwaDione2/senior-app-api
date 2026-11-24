import { Module } from '@nestjs/common';
import { CommunityModule } from '../community/community.module';
import { ModerationController } from './moderation.controller';
import { ModerationService } from './moderation.service';

@Module({
  imports: [CommunityModule],
  controllers: [ModerationController],
  providers: [ModerationService],
})
export class ModerationModule {}
