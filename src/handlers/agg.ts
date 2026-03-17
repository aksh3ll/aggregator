import { getNextFeedToFetch, markFeedFetched } from "src/lib/db/queries/feeds";
import { fetchFeed, RSSFeed } from "../feeds";
import { createPost } from "../lib/db/queries/posts";    
import { Feed } from "src/lib/db/schema";

const re_duration = /^(\d+)(ms|s|m|h)$/;

function parseDuration(durationStr: string): number {
    const match = durationStr.match(re_duration);
    if (!match) {
        throw new Error('invalid duration format');
    }
    const value = parseInt(match[1], 10);
    const unit = match[2];
    switch (unit) {
        case 'ms':
            return value;
        case 's':
            return value * 1000;
        case 'm':
            return value * 60 * 1000;
        case 'h':
            return value * 60 * 60 * 1000;
        default:
            throw new Error('invalid duration unit');
    }
}

export async function handlerAgg(cmdName: string, ...args: string[]) {
    if (args.length < 1) {
        throw new Error('missing the time between feed collection format: <number><unit: ms|s|m|h>');
    }
    const timeBetweenRequests = parseDuration(args[0]);
    console.log(`Collecting feeds every ${timeBetweenRequests} milliseconds...`);

    await scrapeFeeds().catch(handleError);
    const interval = setInterval(() => {
        scrapeFeeds().catch(handleError);
    }, timeBetweenRequests);

    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
            console.log("Shutting down feed aggregator...");
            clearInterval(interval);
            resolve();
        });
    });
}

function handleError(reason: any): void {
    console.log("Error during feed collection:", reason);
}

async function scrapeFeeds(): Promise<void> {
    const feed: Feed | null = await getNextFeedToFetch();
    if (feed) {
        await markFeedFetched(feed.id);
        try {
            const rssFeed: RSSFeed = await fetchFeed(feed.url);
            console.log("Fetched feed: %s", feed.name);
            console.log("Items: %d", rssFeed.channel.item.length);
            rssFeed.channel.item.forEach((item, index) => {
                createPost(item.title, item.link, item.description, new Date(item.pubDate), feed.id).catch((err) => {
                    console.error("Error creating post for feed %s: %s", feed.name, err);
                });
            });
        } catch (error) {
            console.error("Error fetching feed %s: %s", feed.name, error);
        }
    }
}
