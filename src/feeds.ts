import { XMLParser, XMLBuilder, XMLValidator} from "fast-xml-parser";
import fs from "fs";

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
    try {
        const response: Response = await fetch(feedURL, { method: 'GET', headers: { 'User-Agent': 'gator'}});
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: string = await response.text();
        fs.writeFileSync('feed.xml', data); // Save the raw XML to a file for debugging
        return parseFeed(data);
    } catch (error) {
        return Promise.reject(new Error(`Failed to fetch feed: ${error instanceof Error ? error.message : String(error)}`));
    }
}

export function parseFeed(xmlData: string): RSSFeed {
    const options = {
        processEntities: false
    };
    const parser = new XMLParser(options);
    const parsed = parser.parse(xmlData);

    const channel = parsed.rss?.channel;
    if (!channel) {
        throw new Error("Invalid RSS feed: Missing channel element");
    }
    const title: string = channel.title;
    const link: string = channel.link;
    const description: string = channel.description;
    if (!title || !link || !description) {
        throw new Error("Invalid RSS feed: Missing required channel elements (title, link, description)");
    }
    const items: RSSItem[] = (Array.isArray(channel.item) ? channel.item.map((item: any) => (
        !item.title || !item.link || !item.description || !item.pubDate ? null : {
        title: item.title,
        link: item.link,
        description: item.description,
        pubDate: item.pubDate,
    })) : []).filter((item: RSSItem | null): item is RSSItem => item !== null); // Filter out invalid
     
    if (items == null || items.length === 0) {
        throw new Error("Invalid RSS feed: Missing required item elements (title, link, description, pubDate)");
    }

    return {
        channel: {
            title: title,
            link: link,
            description: description,
            item: items,
        },
    };
}
