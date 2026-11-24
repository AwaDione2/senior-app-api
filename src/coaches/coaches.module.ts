import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { CoachesController } from './coaches.controller';
import { CoachesService } from './coaches.service';

@Module({
  imports: [UsersModule],
  controllers: [CoachesController],
  providers: [CoachesService],
})
export class CoachesModule {}
