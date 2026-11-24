import { Controller, Get } from '@nestjs/common';
import { InterestsService } from './interests.service';

/** Matches the "Application mobile (Flutter)" route table: /onboarding/interests. */
@Controller('interests')
export class InterestsController {
  constructor(private readonly interestsService: InterestsService) {}

  @Get()
  catalog() {
    return this.interestsService.getCatalog();
  }
}
