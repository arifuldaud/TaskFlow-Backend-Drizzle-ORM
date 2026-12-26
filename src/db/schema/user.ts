import { integer, pgTable, varchar } from "drizzle-orm/pg-core";



export const usersTable =pgTable("users",{
id: integer().primaryKey().generatedAlwaysAsIdentity(),
name: varchar({length:255}).notNull(),
age: integer().notNull(),
email: varchar({length:255}).notNull().unique(),
phone: varchar({length:20}).unique(),

})

export type user = typeof usersTable.$inferSelect
export type newUser =typeof usersTable.$inferInsert