CREATE TABLE `accounts` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`locale` text DEFAULT 'es' NOT NULL,
	`trial_ends_at` integer NOT NULL,
	`subscription_status` text DEFAULT 'trialing' NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `accounts_email_unique` ON `accounts` (`email`);--> statement-breakpoint
CREATE TABLE `device_settings` (
	`device_id` text PRIMARY KEY NOT NULL,
	`locale` text DEFAULT 'es' NOT NULL,
	`theme` text DEFAULT 'neko-night' NOT NULL,
	`preview_enabled` integer DEFAULT true NOT NULL,
	`epg_refresh_hours` integer DEFAULT 6 NOT NULL,
	`parental_lock_enabled` integer DEFAULT false NOT NULL,
	`revision` integer DEFAULT 1 NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`device_id`) REFERENCES `devices`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `devices` (
	`id` text PRIMARY KEY NOT NULL,
	`account_id` text,
	`device_secret_hash` text NOT NULL,
	`name` text DEFAULT 'Mi televisor' NOT NULL,
	`platform` text NOT NULL,
	`platform_version` text,
	`app_version` text NOT NULL,
	`last_seen_at` integer,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`account_id`) REFERENCES `accounts`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `devices_account_idx` ON `devices` (`account_id`);--> statement-breakpoint
CREATE TABLE `pairing_sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`device_id` text NOT NULL,
	`token_hash` text NOT NULL,
	`short_code` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`expires_at` integer NOT NULL,
	`claimed_at` integer,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`device_id`) REFERENCES `devices`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `pairing_token_unique` ON `pairing_sessions` (`token_hash`);--> statement-breakpoint
CREATE UNIQUE INDEX `pairing_code_unique` ON `pairing_sessions` (`short_code`);--> statement-breakpoint
CREATE TABLE `playlists` (
	`id` text PRIMARY KEY NOT NULL,
	`account_id` text NOT NULL,
	`name` text NOT NULL,
	`source_type` text NOT NULL,
	`encrypted_source` text NOT NULL,
	`encryption_iv` text NOT NULL,
	`epg_url_encrypted` text,
	`enabled` integer DEFAULT true NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`updated_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`account_id`) REFERENCES `accounts`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `playlists_account_idx` ON `playlists` (`account_id`);