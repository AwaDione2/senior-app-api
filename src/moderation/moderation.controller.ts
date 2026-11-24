import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ModerationService } from './moderation.service';

@Controller('moderation')
export class ModerationController {
  constructor(private readonly moderationService: ModerationService) {}

  @Get('queue')
  queue() {
    return this.moderationService.queue();
  }

  @Post(':id/decision')
  decide(@Param('id') id: string, @Body() body: { approve: boolean }) {
    return this.moderationService.decide(id, body.approve);
  }
}
