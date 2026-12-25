import { IsBoolean, IsDateString, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateReminderDto {
  @IsIn(['RendezVous', 'Medicament', 'Hydratation', 'Etirement', 'Priere', 'Repas', 'Autre'])
  type: 'RendezVous' | 'Medicament' | 'Hydratation' | 'Etirement' | 'Priere' | 'Repas' | 'Autre';

  @IsString()
  @MaxLength(140)
  label: string;

  /** ISO 8601 — the local device clock decides when to actually notify. */
  @IsDateString()
  scheduledAt: string;

  /** When true, only `scheduledAt`'s time-of-day matters — the device
   * reschedules this every day on its own. */
  @IsOptional()
  @IsBoolean()
  repeatDaily?: boolean;
}
