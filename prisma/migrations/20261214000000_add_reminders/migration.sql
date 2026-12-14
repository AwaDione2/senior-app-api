-- CreateEnum
CREATE TYPE "ReminderType" AS ENUM ('RendezVous', 'Medicament', 'Autre');

-- CreateTable
CREATE TABLE "Reminder" (
    "id" TEXT NOT NULL,
    "userPhone" TEXT NOT NULL,
    "type" "ReminderType" NOT NULL,
    "label" TEXT NOT NULL,
    "scheduledAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Reminder_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Reminder" ADD CONSTRAINT "Reminder_userPhone_fkey" FOREIGN KEY ("userPhone") REFERENCES "User"("phone") ON DELETE CASCADE ON UPDATE CASCADE;
