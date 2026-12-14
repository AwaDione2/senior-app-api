import { Body, Controller, Delete, Get, Headers, Param, Post } from '@nestjs/common';
import { phoneFromAuthHeader } from '../auth/token.util';
import { CreateReminderDto } from './dto/reminder.dto';
import { RemindersService } from './reminders.service';

/** "Rappels" — personal reminders (rendez-vous médical / prise de médicament). */
@Controller('reminders')
export class RemindersController {
  constructor(private readonly remindersService: RemindersService) {}

  @Get()
  list(@Headers('authorization') authHeader?: string) {
    return this.remindersService.list(phoneFromAuthHeader(authHeader));
  }

  @Post()
  create(@Headers('authorization') authHeader: string | undefined, @Body() dto: CreateReminderDto) {
    return this.remindersService.create(phoneFromAuthHeader(authHeader), dto);
  }

  @Delete(':id')
  async remove(@Headers('authorization') authHeader: string | undefined, @Param('id') id: string) {
    await this.remindersService.remove(phoneFromAuthHeader(authHeader), id);
    return { deleted: true };
  }
}
