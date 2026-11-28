/*
  Warnings:

  - You are about to drop the column `description` on the `Technology` table. All the data in the column will be lost.
  - You are about to drop the `_ArmorToMovie` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ArmorToTechnology` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `movieId` to the `Armor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `technologyId` to the `Armor` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `_ArmorToMovie` DROP FOREIGN KEY `_ArmorToMovie_A_fkey`;

-- DropForeignKey
ALTER TABLE `_ArmorToMovie` DROP FOREIGN KEY `_ArmorToMovie_B_fkey`;

-- DropForeignKey
ALTER TABLE `_ArmorToTechnology` DROP FOREIGN KEY `_ArmorToTechnology_A_fkey`;

-- DropForeignKey
ALTER TABLE `_ArmorToTechnology` DROP FOREIGN KEY `_ArmorToTechnology_B_fkey`;

-- AlterTable
ALTER TABLE `Armor` ADD COLUMN `movieId` INTEGER NOT NULL,
    ADD COLUMN `technologyId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `Category` MODIFY `description` TEXT NULL;

-- AlterTable
ALTER TABLE `Technology` DROP COLUMN `description`;

-- DropTable
DROP TABLE `_ArmorToMovie`;

-- DropTable
DROP TABLE `_ArmorToTechnology`;

-- AddForeignKey
ALTER TABLE `Armor` ADD CONSTRAINT `Armor_technologyId_fkey` FOREIGN KEY (`technologyId`) REFERENCES `Technology`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Armor` ADD CONSTRAINT `Armor_movieId_fkey` FOREIGN KEY (`movieId`) REFERENCES `Movie`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
