import { expect, it } from "vitest";
import { parseFeed, RSSFeed } from "./feeds";    

const SAMPLE_FEED = `<rss xmlns:atom="http://www.w3.org/2005/Atom" version="2.0">
<channel>
  <title>RSS Feed Example</title>
  <link>https://www.example.com</link>
  <description>This is an example RSS feed</description>
  <item>
    <title>First Article</title>
    <link>https://www.example.com/article1</link>
    <description>This is the content of the first article.</description>
    <pubDate>Mon, 06 Sep 2021 12:00:00 GMT</pubDate>
  </item>
  <item>
    <title>Second Article</title>
    <link>https://www.example.com/article2</link>
    <description>Here's the content of the second article.</description>
    <pubDate>Tue, 07 Sep 2021 14:30:00 GMT</pubDate>
  </item>
</channel>
</rss>`;


it("Test parseFeed works", async () => {
  const feed: RSSFeed = parseFeed(SAMPLE_FEED);
  expect(feed.channel.title).toBe("RSS Feed Example");
  expect(feed.channel.link).toBe("https://www.example.com");
  expect(feed.channel.description).toBe("This is an example RSS feed");
  expect(feed.channel.item.length).toBe(2);
  expect(feed.channel.item[0].title).toBe("First Article");
  expect(feed.channel.item[0].link).toBe("https://www.example.com/article1");
  expect(feed.channel.item[0].description).toBe("This is the content of the first article.");
  expect(feed.channel.item[0].pubDate).toBe("Mon, 06 Sep 2021 12:00:00 GMT");
  expect(feed.channel.item[1].title).toBe("Second Article");
  expect(feed.channel.item[1].link).toBe("https://www.example.com/article2");
  expect(feed.channel.item[1].description).toBe("Here's the content of the second article.");
  expect(feed.channel.item[1].pubDate).toBe("Tue, 07 Sep 2021 14:30:00 GMT");
});
