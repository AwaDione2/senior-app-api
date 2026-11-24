import { IsIn, IsString } from 'class-validator';

export class CreatePostDto {
  @IsString()
  title: string;

  @IsString()
  tag: string;

  @IsIn(['Texte', 'Photo', 'Audio'])
  format: 'Texte' | 'Photo' | 'Audio';
}
