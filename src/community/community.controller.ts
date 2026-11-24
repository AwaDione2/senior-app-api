import { Body, Controller, Get, Headers, Param, Post } from '@nestjs/common';
import { phoneFromAuthHeader, tryPhoneFromAuthHeader } from '../auth/token.util';
import { CommunityService } from './community.service';
import { CreatePostDto } from './dto/create-post.dto';

/** Matches the "Application mobile (Flutter)" route table: /forum. */
@Controller('posts')
export class CommunityController {
  constructor(private readonly communityService: CommunityService) {}

  @Get()
  list(@Headers('authorization') authHeader?: string) {
    return this.communityService.list(tryPhoneFromAuthHeader(authHeader));
  }

  @Post()
  create(@Headers('authorization') authHeader: string | undefined, @Body() dto: CreatePostDto) {
    return this.communityService.create(phoneFromAuthHeader(authHeader), dto);
  }

  @Post(':id/report')
  report(@Param('id') id: string) {
    return this.communityService.report(id);
  }
}
