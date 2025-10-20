`feed.rss` - Downloaded from [APOD](https://apod.com/feed.rss)

`feed.rss to feed.json.ts` - Converts the RSS feed to JSONL format with structured data including date, summary, alt text, description, and image URLs

`feed.jsonl` - Generated JSONL file containing parsed APOD entries with one JSON object per line

`serveJsonl.ts` - Elysia server that serves APOD records from feed.jsonl via HTTP GET requests with date query parameters on port 10001
