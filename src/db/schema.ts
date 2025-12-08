import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const todos = pgTable ('todos', {
  it: uuid('id').primaryKey(),
  task: text('task').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp().defaultNow().$onUpdate(() => new Date()).notNull()
   
})