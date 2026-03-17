import { and, asc, eq } from "drizzle-orm";
import { db } from "../index.js";
import { feeds, users, feedFollows, FeedFollow } from "../schema.js";

export async function createFeedFollow(userId: string, feedId: string):
        Promise<{ feedFollow: FeedFollow; feed: { id: string; name: string }; user: { id: string; name: string } } | null>  {
    const [newFeedFollow] = await db.insert(feedFollows).values({ userId, feedId }).returning();

    const [result] = await db.select().from(feedFollows)
        .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
        .innerJoin(users, eq(feedFollows.userId, users.id))
        .orderBy(asc(feeds.createdAt));
    
    return result && {
        feedFollow: newFeedFollow,
        feed: { id: result.feeds.id, name: result.feeds.name },
        user: { id: result.users.id, name: result.users.name },
    };
}

export async function deleteFeedFollow(userId: string, feedId: string): Promise<boolean> {
    const results = await db.delete(feedFollows)
        .where(and(
                eq(feedFollows.userId, userId),
                eq(feedFollows.feedId, feedId)))
        .returning({ deletedId: feedFollows.id });;
    return results.length > 0;
}

export async function getFeedFollowsForUser(userId: string): Promise<{ id: string; name: string; url: string }[]> {
    const results = await db.select().from(feedFollows)
        .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
        .where(eq(feedFollows.userId, userId))
        .orderBy(asc(feeds.createdAt));
    
    return results.map(({ feeds: feed }) => ({
        id: feed.id,
        name: feed.name,
        url: feed.url,
    }));
}
