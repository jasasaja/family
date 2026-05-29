import { pgTable, uuid, varchar, text, timestamp } from 'drizzle-orm/pg-core';

export const trees = pgTable('trees', {
  id: uuid('id').primaryKey().defaultRandom(),
  paymentStatus: varchar('payment_status').default('PENDING'),
});

export const members = pgTable('members', {
  id: uuid('id').primaryKey().defaultRandom(),
  treeId: uuid('tree_id'),
  firstName: varchar('first_name'),
  lastName: varchar('last_name'),
  gender: varchar('gender'),
  birthDate: timestamp('birth_date'),
  deathDate: timestamp('death_date'),
  fatherId: uuid('father_id'),
  motherId: uuid('mother_id'),
});
