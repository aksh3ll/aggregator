import { getFeedByUrl } from "../lib/db/queries/feeds";
import { createFeedFollow } from "../lib/db/queries/feedFollows";
import { User } from "src/lib/db/schema";

export async function handlerFollow(cmdName: string, user: User, ...args: string[]): Promise<void> {
    if (args.length < 1) {
        console.error("missing url");
        process.exit(1);
    }
    const url = args[0];

    const feed = await getFeedByUrl(url);
    if (feed == null) {
        throw new Error('feed not found');
    }

    const result = await createFeedFollow(user.id, feed.id);
    if (result == null) {
        throw new Error('failed to follow feed');
    }
    console.log('%s followed feed: %s', result.user.name, result.feed.name);
}
