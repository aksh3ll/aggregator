import { desc, eq } from "drizzle-orm";
import { db } from "../index.js";
import { feeds, Feed, users, feedFollows } from "../schema.js";
import { posts, Post } from "../schema.js";


export async function createPost(title: string, url: string, description: string | null, publishedAt: Date | null, feedId: string): Promise<Post> {
    const [result] = await db.insert(posts)
        .values({ title, url, description, publishedAt, feedId })
        .onConflictDoNothing({ target: posts.url })
        .returning();
    return result;
}

export async function getPostsForUser(userId: string, limit: number):
        Promise<{ post: Post; feed: { id: string; name: string } }[]> {
    const results = await db.select().from(posts)
        .innerJoin(feedFollows, eq(posts.feedId, feedFollows.feedId))
        .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
        .where(eq(feedFollows.userId, userId))
        .orderBy(desc(posts.publishedAt))
        .limit(limit);
    
    return results.map(({ posts: post, feeds: feed }) => ({
        post,
        feed: { id: feed.id, name: feed.name },
    }));
}
