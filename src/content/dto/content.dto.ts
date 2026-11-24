import { IsArray, IsIn, IsOptional, IsString } from 'class-validator';

export class CreateContentDto {
  @IsString()
  title: string;

  @IsIn(['Audio', 'Article', 'Programme'])
  format: 'Audio' | 'Article' | 'Programme';

  @IsString()
  length: string;

  @IsArray()
  @IsString({ each: true })
  tags: string[];
}

export class UpdateContentDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsIn(['Audio', 'Article', 'Programme'])
  format?: 'Audio' | 'Article' | 'Programme';

  @IsOptional()
  @IsString()
  length?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
