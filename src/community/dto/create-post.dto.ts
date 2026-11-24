import { IsIn, IsOptional, IsString } from 'class-validator';

export class CreatePostDto {
  @IsString()
  title: string;

  @IsString()
  tag: string;

  @IsIn(['Texte', 'Photo', 'Audio'])
  format: 'Texte' | 'Photo' | 'Audio';

  /** Set when posting from an activity's own discussion thread. */
  @IsOptional()
  @IsString()
  activityId?: string;
}
