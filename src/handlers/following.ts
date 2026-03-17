import { getFeedFollowsForUser } from "../lib/db/queries/feedFollows";
import { User } from "src/lib/db/schema";

export async function handlerFollowing(cmdName: string, user: User): Promise<void> {
    const feeds = await getFeedFollowsForUser(user.id);
    if (feeds.length === 0) {
        console.log('no feeds found');
        return;
    }
    console.log('Feeds followed by %s:', user.name);
    feeds.forEach(feed => {
        console.log('- %s (%s)', feed.name, feed.url);
    });
}
