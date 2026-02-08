/*
  Warnings:

  - The `roles` column on the `Account` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `status` column on the `Account` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Account" DROP COLUMN "roles",
ADD COLUMN     "roles" TEXT[] DEFAULT ARRAY['ROLE_USER']::TEXT[],
DROP COLUMN "status",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'open';
