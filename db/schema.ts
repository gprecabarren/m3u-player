import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

export const accounts = sqliteTable('accounts', {
  id: text('id').primaryKey(),
  email: text('email').notNull(),
  locale: text('locale').notNull().default('es'),
  trialEndsAt: integer('trial_ends_at', { mode: 'timestamp' }).notNull(),
  subscriptionStatus: text('subscription_status').notNull().default('trialing'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
}, (table) => [uniqueIndex('accounts_email_unique').on(table.email)]);

export const devices = sqliteTable('devices', {
  id: text('id').primaryKey(),
  accountId: text('account_id').references(() => accounts.id, { onDelete: 'cascade' }),
  deviceSecretHash: text('device_secret_hash').notNull(),
  name: text('name').notNull().default('Mi televisor'),
  platform: text('platform').notNull(),
  platformVersion: text('platform_version'),
  appVersion: text('app_version').notNull(),
  lastSeenAt: integer('last_seen_at', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
}, (table) => [index('devices_account_idx').on(table.accountId)]);

export const pairingSessions = sqliteTable('pairing_sessions', {
  id: text('id').primaryKey(),
  deviceId: text('device_id').notNull().references(() => devices.id, { onDelete: 'cascade' }),
  tokenHash: text('token_hash').notNull(),
  shortCode: text('short_code').notNull(),
  status: text('status').notNull().default('pending'),
  expiresAt: integer('expires_at', { mode: 'timestamp' }).notNull(),
  claimedAt: integer('claimed_at', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
}, (table) => [uniqueIndex('pairing_token_unique').on(table.tokenHash), uniqueIndex('pairing_code_unique').on(table.shortCode)]);

export const playlists = sqliteTable('playlists', {
  id: text('id').primaryKey(),
  accountId: text('account_id').notNull().references(() => accounts.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  sourceType: text('source_type').notNull(),
  encryptedSource: text('encrypted_source').notNull(),
  encryptionIv: text('encryption_iv').notNull(),
  epgUrlEncrypted: text('epg_url_encrypted'),
  enabled: integer('enabled', { mode: 'boolean' }).notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
}, (table) => [index('playlists_account_idx').on(table.accountId)]);

export const deviceSettings = sqliteTable('device_settings', {
  deviceId: text('device_id').primaryKey().references(() => devices.id, { onDelete: 'cascade' }),
  locale: text('locale').notNull().default('es'),
  theme: text('theme').notNull().default('neko-night'),
  previewEnabled: integer('preview_enabled', { mode: 'boolean' }).notNull().default(true),
  epgRefreshHours: integer('epg_refresh_hours').notNull().default(6),
  parentalLockEnabled: integer('parental_lock_enabled', { mode: 'boolean' }).notNull().default(false),
  revision: integer('revision').notNull().default(1),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});
