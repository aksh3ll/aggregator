import { createFeed } from "../lib/db/queries/feeds";
import { createFeedFollow } from "../lib/db/queries/feedFollows";
import { Feed, User } from "src/lib/db/schema";
import { printFeed } from "./feeds.utils";

export async function handlerAddfeed(cmdName: string, user: User, ...args: string[]) {
    if (args.length < 2) {
        throw new Error('missing Title and/or URL');
    }
    const [title, url]: [string, string] = [args[0], args[1]];

    const feed: Feed = await createFeed(title, url, user.id);
    if (feed == null) {
        throw new Error('failed to create feed');
    }

    const result = await createFeedFollow(user.id, feed.id);
    if (result == null) {
        throw new Error('failed to follow feed');
    }

    printFeed(feed, user);
}
