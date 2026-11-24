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

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.contentService.findOne(id);
  }
}
