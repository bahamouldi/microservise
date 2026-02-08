/*
  Warnings:

  - You are about to drop the column `content` on the `Article` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "AccountRole" AS ENUM ('ROLE_ADMIN', 'ROLE_USER');

-- CreateEnum
CREATE TYPE "AccountStatus" AS ENUM ('open', 'closed');

-- AlterTable
ALTER TABLE "Article" DROP COLUMN "content",
ADD COLUMN     "body" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "description" TEXT;

-- CreateTable
CREATE TABLE "Account" (
    "uid" TEXT NOT NULL,
    "login" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "roles" "AccountRole"[],
    "status" "AccountStatus" NOT NULL DEFAULT 'open',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("uid")
);

-- CreateTable
CREATE TABLE "Token" (
    "id" TEXT NOT NULL,
    "accessToken" TEXT NOT NULL,
    "accessTokenExpiresAt" TIMESTAMP(3) NOT NULL,
    "refreshToken" TEXT NOT NULL,
    "refreshTokenExpiresAt" TIMESTAMP(3) NOT NULL,
    "accountUid" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Token_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Account_login_key" ON "Account"("login");

-- CreateIndex
CREATE UNIQUE INDEX "Token_accessToken_key" ON "Token"("accessToken");

-- CreateIndex
CREATE UNIQUE INDEX "Token_refreshToken_key" ON "Token"("refreshToken");

-- AddForeignKey
ALTER TABLE "Token" ADD CONSTRAINT "Token_accountUid_fkey" FOREIGN KEY ("accountUid") REFERENCES "Account"("uid") ON DELETE CASCADE ON UPDATE CASCADE;
