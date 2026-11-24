import { Body, Controller, Get, Headers, Patch, Put } from '@nestjs/common';
import { phoneFromAuthHeader } from '../auth/token.util';
import { UpdateInterestsDto } from './dto/update-interests.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UsersService } from './users.service';

/** Matches the "Application mobile (Flutter)" route table: /onboarding/profile, /onboarding/interests. */
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  me(@Headers('authorization') authHeader?: string) {
    return this.usersService.getOrCreate(phoneFromAuthHeader(authHeader));
  }

  @Patch('me')
  updateMe(@Headers('authorization') authHeader: string | undefined, @Body() dto: UpdateProfileDto) {
    const phone = phoneFromAuthHeader(authHeader);
    this.usersService.getOrCreate(phone);
    return this.usersService.update(phone, dto);
  }

  @Put('me/interests')
  updateMyInterests(
    @Headers('authorization') authHeader: string | undefined,
    @Body() dto: UpdateInterestsDto,
  ) {
    const phone = phoneFromAuthHeader(authHeader);
    this.usersService.getOrCreate(phone);
    return this.usersService.updateInterests(phone, dto);
  }
}
