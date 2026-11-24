import { Module } from '@nestjs/common';
import { AdminActivitiesController } from './admin-activities.controller';
import { GroupActivitiesController } from './group-activities.controller';
import { GroupActivitiesService } from './group-activities.service';

@Module({
  controllers: [GroupActivitiesController, AdminActivitiesController],
  providers: [GroupActivitiesService],
})
export class GroupActivitiesModule {}
