
ALTER TABLE `rating` ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;


ALTER TABLE `store` ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    MODIFY `name` VARCHAR(255) NOT NULL,
    MODIFY `email` VARCHAR(255) NOT NULL;


ALTER TABLE `user` MODIFY `email` VARCHAR(255) NOT NULL;

CREATE INDEX `Rating_userId_idx` ON `Rating`(`userId`);

CREATE INDEX `Store_name_idx` ON `Store`(`name`);

CREATE INDEX `Store_address_idx` ON `Store`(`address`);

CREATE INDEX `User_email_idx` ON `User`(`email`);

CREATE INDEX `User_role_idx` ON `User`(`role`);

CREATE INDEX `User_name_idx` ON `User`(`name`);

ALTER TABLE `rating` RENAME INDEX `Rating_storeId_fkey` TO `Rating_storeId_idx`;

ALTER TABLE `store` RENAME INDEX `Store_ownerId_fkey` TO `Store_ownerId_idx`;
