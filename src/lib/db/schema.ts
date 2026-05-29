import { pgTable, uuid, varchar, timestamp, pgEnum, foreignKey, unique } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Registrasi jenis enumerasi PostgreSQL ke dalam Drizzle ORM
export const paymentStatusEnum = pgEnum('payment_status', ['PENDING', 'PAID', 'EXPIRED']);
export const genderEnum = pgEnum('gender', ['MALE', 'FEMALE', 'UNKNOWN']);

// Tabel Pengguna Aplikasi
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// Tabel Pohon Silsilah
export const trees = pgTable('trees', {
  id: uuid('id').primaryKey().defaultRandom(),
  ownerId: uuid('owner_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  paymentStatus: paymentStatusEnum('payment_status').default('PENDING').notNull(),
  xenditInvoiceId: varchar('xendit_invoice_id', { length: 255 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// Tabel Anggota Keluarga
export const members = pgTable('members', {
  id: uuid('id').defaultRandom().notNull(),
  treeId: uuid('tree_id')
    .references(() => trees.id, { onDelete: 'cascade' })
    .notNull(),
  firstName: varchar('first_name', { length: 255 }).notNull(),
  lastName: varchar('last_name', { length: 255 }),
  gender: genderEnum('gender').default('UNKNOWN').notNull(),
  birthDate: timestamp('birth_date'),
  deathDate: timestamp('death_date'),
  fatherId: uuid('father_id'),
  motherId: uuid('mother_id'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  unique('unique_tree_member_key').on(table.treeId, table.id),
  foreignKey({
    columns: [table.treeId, table.fatherId],
    foreignColumns: [table.treeId, table.id],
    name: 'fk_father_member_isolation_ref'
  }).onDelete('set null'),
  foreignKey({
    columns: [table.treeId, table.motherId],
    foreignColumns: [table.treeId, table.id],
    name: 'fk_mother_member_isolation_ref'
  }).onDelete('set null'),
]);

export const usersRelations = relations(users, ({ many }) => ({
  trees: many(trees),
}));

export const treesRelations = relations(trees, ({ one, many }) => ({
  owner: one(users, {
    fields: [trees.ownerId],
    references: [users.id],
  }),
  members: many(members),
}));

export const membersRelations = relations(members, ({ one }) => ({
  tree: one(trees, {
    fields: [members.treeId],
    references: [trees.id],
  }),
  father: one(members, {
    fields: [members.fatherId],
    references: [members.id],
    relationName: 'father_relation',
  }),
  mother: one(members, {
    fields: [members.motherId],
    references: [members.id],
    relationName: 'mother_relation',
  }),
}));
