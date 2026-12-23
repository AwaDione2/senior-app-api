import { IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateActivityDto {
  @IsString()
  title: string;

  @IsString()
  when: string;

  /** ISO 8601 — the real session start, used for /activities/next and the
   * client's à venir/en cours/terminée state. `when` stays the free-text
   * label shown on screen. */
  @IsOptional()
  @IsDateString()
  startAt?: string;

  @IsString()
  tag: string;

  @IsOptional()
  @IsString()
  coach?: string;

  @IsOptional()
  @IsString()
  coachId?: string;
}

export class UpdateActivityDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  when?: string;

  @IsOptional()
  @IsDateString()
  startAt?: string;

  @IsOptional()
  @IsString()
  tag?: string;

  @IsOptional()
  @IsString()
  coach?: string;

  @IsOptional()
  @IsString()
  coachId?: string;
}
