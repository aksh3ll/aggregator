import { getFeedByUrl  } from "../lib/db/queries/feeds";
import { deleteFeedFollow } from "../lib/db/queries/feedFollows";
import { User } from "src/lib/db/schema";

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]): Promise<void> {
    if (args.length < 1) {
        console.error("missing url");
        process.exit(1);
    }
    const url = args[0];

    const feed = await getFeedByUrl(url);
    if (feed == null) {
        throw new Error('feed not found');
    }

    const result = await deleteFeedFollow(user.id, feed.id);
    if (!result) {
        throw new Error('failed to unfollow feed');
    }
    console.log('%s unfollowed feed: %s', user.name, feed.name);
}
