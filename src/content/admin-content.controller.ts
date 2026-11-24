import { Body, Controller, Delete, Param, Patch, Post } from '@nestjs/common';
import { ContentService } from './content.service';
import { CreateContentDto, UpdateContentDto } from './dto/content.dto';

/** Back-office only. See "Back-office administrateur" in the technical proposal doc. */
@Controller('admin/content')
export class AdminContentController {
  constructor(private readonly contentService: ContentService) {}

  @Post()
  create(@Body() dto: CreateContentDto) {
    return this.contentService.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateContentDto) {
    return this.contentService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    this.contentService.delete(id);
    return { deleted: true };
  }
}
