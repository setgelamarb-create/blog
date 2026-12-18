import { posts } from "../data";
export function GET(request) {
  const base = new URL(request.url).origin;
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Blog</title><link>' +
      base +
      "</link><description>Recent blog posts</description>" +
      posts
        .map(
          (p) =>
            "<item><title><![CDATA[" +
            p.title +
            "]]></title><link>" +
            base +
            "/blog/" +
            p.slug +
            "</link><description><![CDATA[" +
            p.summary +
            "]]></description></item>",
        )
        .join("") +
      "</channel></rss>",
    { headers: { "Content-Type": "application/rss+xml" } },
  );
}
