import { Controller, Get, Headers, Param } from '@nestjs/common';
import { tryPhoneFromAuthHeader } from '../auth/token.util';
import { ContentService } from './content.service';

/** Matches the "Application mobile (Flutter)" route table: /home. */
@Controller('content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get()
  list(@Headers('authorization') authHeader?: string) {
    return this.contentService.list(tryPhoneFromAuthHeader(authHeader));
  }

  // Must come before @Get(':id') — otherwise Nest matches "daily-digest"
  // as an :id first.
  @Get('daily-digest/today')
  todayDigest() {
    return this.contentService.todayDigest();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.contentService.findOne(id);
  }
}
