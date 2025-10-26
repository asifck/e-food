/*
  Warnings:

  - The `imagePath` column on the `Foods` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Foods" DROP COLUMN "imagePath",
ADD COLUMN     "imagePath" JSONB;
