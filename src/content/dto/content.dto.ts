import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class ContentStepDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  /** Programme/"Club lecture" steps only — the book this week proposes. */
  @IsOptional()
  @IsString()
  author?: string;

  /** Whether `freeUrl` points to a legally free (public-domain) full text. */
  @IsOptional()
  @IsBoolean()
  freeAvailable?: boolean;

  /** Relative path served by this API (e.g. "/books/candide.pdf") or an absolute URL. */
  @IsOptional()
  @IsString()
  freeUrl?: string;
}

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

  /** Article body (plain text / simple markdown). */
  @IsOptional()
  @IsString()
  body?: string;

  /** Audio format only — hosted file URL, no upload/storage yet. */
  @IsOptional()
  @IsString()
  audioUrl?: string;

  /** Audio format only — an external demo video (e.g. YouTube), linked not hosted. */
  @IsOptional()
  @IsString()
  videoUrl?: string;

  /** Programme format only — the weekly/step-by-step plan. */
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ContentStepDto)
  steps?: ContentStepDto[];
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

  @IsOptional()
  @IsString()
  body?: string;

  @IsOptional()
  @IsString()
  audioUrl?: string;

  @IsOptional()
  @IsString()
  videoUrl?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ContentStepDto)
  steps?: ContentStepDto[];
}
