import { User } from "src/lib/db/schema";
import { getPostsForUser } from "src/lib/db/queries/posts";

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]): Promise<void> {
    let limit = 2;
    if (args.length >= 1) {
        limit = parseInt(args[0], 10);
        if (isNaN(limit)) {
            throw new Error("invalid limit");
        }
    }
    const posts = await getPostsForUser(user.id, limit);
    for (const { post, feed } of posts) {
        console.log(`[${feed.name}] ${post.title} - ${post.url}`);
    }
}
