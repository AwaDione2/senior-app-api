import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { CoachesService } from './coaches.service';
import { CreateCoachDto, UpdateCoachDto } from './dto/coach.dto';

/** Back-office only. See "Back-office administrateur" in the technical proposal doc. */
@Controller('admin/coaches')
export class CoachesController {
  constructor(private readonly coachesService: CoachesService) {}

  @Get()
  list() {
    return this.coachesService.list();
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.coachesService.get(id);
  }

  /** The coach's "groupe" — every member assigned to them. */
  @Get(':id/members')
  members(@Param('id') id: string) {
    return this.coachesService.members(id);
  }

  @Post()
  create(@Body() dto: CreateCoachDto) {
    return this.coachesService.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateCoachDto) {
    return this.coachesService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    this.coachesService.delete(id);
    return { deleted: true };
  }
}
