import { IsOptional, IsString } from 'class-validator';

/** Étape 1 sur 2 du profil — voir Ecran2-Profil.dc.html. */
export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  fullName?: string;

  /** The only identifier ever shown to other members — never fullName. */
  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  region?: string;

  @IsOptional()
  @IsString()
  locality?: string;

  @IsOptional()
  @IsString()
  ageRange?: string;

  @IsOptional()
  @IsString()
  education?: string;

  @IsOptional()
  @IsString()
  profession?: string;

  @IsOptional()
  @IsString()
  spiritualPractice?: string;
}
