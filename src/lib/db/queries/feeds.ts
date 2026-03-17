import { asc, eq, sql } from "drizzle-orm";
import { db } from "../index.js";
import { feeds, Feed, users } from "../schema.js";

export async function createFeed(name: string, url: string, userId: string): Promise<Feed> {
  const [result] = await db.insert(feeds).values({ name, url, userId }).returning();
  return result;
}

export async function getFeedByUrl(url: string): Promise<Feed | null> {
    const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
    return result;
}

export async function markFeedFetched(id: string): Promise<Feed | null> {
    const [result] = await db.update(feeds)
        .set({ lastFetchedAt: new Date() })
        .where(eq(feeds.id, id))
        .returning();
    return result;
}

export async function getNextFeedToFetch(): Promise<Feed | null> {
    const results: Feed[] = await db.execute(sql`SELECT * FROM ${feeds} ORDER BY ${feeds.lastFetchedAt} ASC NULLS FIRST LIMIT 1`)
    return results[0];
}

export async function getFeedsAndUsers(): Promise<{ feed: Feed; user: { id: string; name: string } }[]> {
    const results = await db.select().from(feeds)
        .innerJoin(users, eq(feeds.userId, users.id))
        .orderBy(asc(feeds.createdAt));
    
    return results.map(({ feeds: feed, users: user }) => ({
        feed,
        user: { id: user.id, name: user.name }
    }));
}
