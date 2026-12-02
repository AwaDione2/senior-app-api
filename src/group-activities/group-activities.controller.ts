import { Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { GroupActivitiesService } from './group-activities.service';

/** Matches the "Application mobile (Flutter)" route table: /home, /activities. */
@Controller('activities')
export class GroupActivitiesController {
  constructor(private readonly groupActivitiesService: GroupActivitiesService) {}

  @Get()
  list() {
    return this.groupActivitiesService.list();
  }

  @Get('next')
  next() {
    return this.groupActivitiesService.next();
  }

  @Post(':id/join')
  async join(@Param('id') id: string) {
    const activity = await this.groupActivitiesService.findOne(id);
    if (!activity) throw new NotFoundException('No such activity');
    // TODO: track participants now that Postgres is wired up.
    return { joined: true, activity };
  }
}
