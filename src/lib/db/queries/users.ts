import { asc, eq } from "drizzle-orm";
import { db } from "../index.js";
import { users, User } from "../schema.js";

export async function createUser(name: string): Promise<User> {
  const [result] = await db.insert(users).values({ name: name }).returning();
  return result;
}

export async function getUserByName(name: string): Promise<User | null> {
  const result = await db.select().from(users).where(eq(users.name,name));
  return result[0] || null;
}

export async function resetUsers(): Promise<void> {
  await db.delete(users);
}

export async function getAllUsers(): Promise<User[]> {
  return await db.select().from(users).orderBy(asc(users.name));
}
