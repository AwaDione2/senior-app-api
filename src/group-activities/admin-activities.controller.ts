import { Body, Controller, Delete, Param, Patch, Post } from '@nestjs/common';
import { CreateActivityDto, UpdateActivityDto } from './dto/activity.dto';
import { GroupActivitiesService } from './group-activities.service';

/** Back-office only. See "Back-office administrateur" in the technical proposal doc. */
@Controller('admin/activities')
export class AdminActivitiesController {
  constructor(private readonly groupActivitiesService: GroupActivitiesService) {}

  @Post()
  create(@Body() dto: CreateActivityDto) {
    return this.groupActivitiesService.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateActivityDto) {
    return this.groupActivitiesService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    this.groupActivitiesService.delete(id);
    return { deleted: true };
  }
}
