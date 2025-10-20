CREATE TABLE `prefix` (
	`guildId` varchar(30) NOT NULL,
	`prefix` char(3) DEFAULT '+',
	CONSTRAINT `prefix_guildId` PRIMARY KEY(`guildId`)
);
--> statement-breakpoint
DROP TABLE `users_table`;