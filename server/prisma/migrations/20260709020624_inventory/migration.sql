/*
  Warnings:

  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');

-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "Users" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "role" "Role" NOT NULL DEFAULT 'USER',

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GreenBeans" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "origin" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "altitude" INTEGER NOT NULL,
    "variety" TEXT NOT NULL,
    "batch" TEXT NOT NULL,
    "providerId" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "orderWhenLess" INTEGER NOT NULL,

    CONSTRAINT "GreenBeans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Roasts" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "greenBeanId" INTEGER NOT NULL,
    "greenQuantity" INTEGER NOT NULL,
    "roastedQuantity" INTEGER NOT NULL,

    CONSTRAINT "Roasts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoastedBeans" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "greenBeanId" INTEGER NOT NULL,
    "greenQuantity" INTEGER NOT NULL,
    "roastedQuantity" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RoastedBeans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Providers" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "email" TEXT,
    "address" TEXT,
    "phone" TEXT,

    CONSTRAINT "Providers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sales" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "roastedBeanId" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,

    CONSTRAINT "Sales_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_email_key" ON "Users"("email");

-- AddForeignKey
ALTER TABLE "GreenBeans" ADD CONSTRAINT "GreenBeans_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Providers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Roasts" ADD CONSTRAINT "Roasts_greenBeanId_fkey" FOREIGN KEY ("greenBeanId") REFERENCES "GreenBeans"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoastedBeans" ADD CONSTRAINT "RoastedBeans_greenBeanId_fkey" FOREIGN KEY ("greenBeanId") REFERENCES "GreenBeans"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sales" ADD CONSTRAINT "Sales_roastedBeanId_fkey" FOREIGN KEY ("roastedBeanId") REFERENCES "RoastedBeans"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
