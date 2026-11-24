import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { UsersService } from '../users/users.service';

/** Back-office only — not called by the mobile app. See "Back-office administrateur" in the technical proposal doc. */
@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  list() {
    return this.usersService.list();
  }

  /** The back-office's Users edit form saves through here — coachId and
   * active together, whichever the form actually changed. */
  @Patch(':phone')
  update(@Param('phone') phone: string, @Body() body: { coachId?: string | null; active?: boolean }) {
    let profile = this.usersService.getOrCreate(phone);
    if (body.coachId !== undefined) profile = this.usersService.assignCoach(phone, body.coachId);
    if (body.active !== undefined) profile = this.usersService.setActive(phone, body.active);
    return profile;
  }

  @Patch(':phone/coach')
  assignCoach(@Param('phone') phone: string, @Body() body: { coachId: string | null }) {
    return this.usersService.assignCoach(phone, body.coachId);
  }

  @Patch(':phone/active')
  setActive(@Param('phone') phone: string, @Body() body: { active: boolean }) {
    return this.usersService.setActive(phone, body.active);
  }
}
