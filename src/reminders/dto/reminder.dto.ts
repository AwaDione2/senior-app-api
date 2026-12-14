import { IsDateString, IsIn, IsString, MaxLength } from 'class-validator';

export class CreateReminderDto {
  @IsIn(['RendezVous', 'Medicament', 'Autre'])
  type: 'RendezVous' | 'Medicament' | 'Autre';

  @IsString()
  @MaxLength(140)
  label: string;

  /** ISO 8601 — the local device clock decides when to actually notify. */
  @IsDateString()
  scheduledAt: string;
}
