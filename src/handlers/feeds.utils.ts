import { Feed, User } from "src/lib/db/schema";


export function printFeed(feed: Feed, user: User) {
    console.log("Feed Title: %s", feed.name);
    console.log("Feed URL: %s", feed.url);
    console.log("Added by User: %s", user.name);
}
