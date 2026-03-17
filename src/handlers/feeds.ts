import { getFeedsAndUsers } from "../lib/db/queries/feeds";
import { Feed, User } from "src/lib/db/schema";
import { printFeed } from "./feeds.utils";

export async function handlerFeeds(cmdName: string) {
    const feedsAndUsers = await getFeedsAndUsers();
    feedsAndUsers.forEach(({ feed, user }, index) => {
        console.log(`Feed ${index + 1}:`);
        printFeed(feed, user as User);
    });
}
