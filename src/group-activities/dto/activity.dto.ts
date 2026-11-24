import { IsOptional, IsString } from 'class-validator';

export class CreateActivityDto {
  @IsString()
  title: string;

  @IsString()
  when: string;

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
  @IsString()
  tag?: string;

  @IsOptional()
  @IsString()
  coach?: string;

  @IsOptional()
  @IsString()
  coachId?: string;
}
