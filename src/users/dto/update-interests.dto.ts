import { IsArray, IsString } from 'class-validator';

/** Étape 2 sur 2 du profil — voir Ecran2b-Interets.dc.html. */
export class UpdateInterestsDto {
  @IsArray()
  @IsString({ each: true })
  interests: string[];

  @IsArray()
  @IsString({ each: true })
  topics: string[];
}
