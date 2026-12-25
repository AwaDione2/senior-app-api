-- AlterEnum
ALTER TYPE "ReminderType" ADD VALUE 'Hydratation';
ALTER TYPE "ReminderType" ADD VALUE 'Etirement';

-- AlterTable
ALTER TABLE "User" ADD COLUMN "spiritualPractice" TEXT;

-- AlterTable
ALTER TABLE "Reminder" ADD COLUMN "repeatDaily" BOOLEAN NOT NULL DEFAULT false;
