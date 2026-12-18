import { article, posts } from "../../data";
import { Card, Tags } from "../../cards";
import Signup from "../../signup";
import { notFound } from "next/navigation";
export default async function Detail({ params }) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const full = post === posts[3];
  const related = full
    ? [0, 1, 2, 4, 5, 6, 7, 8, 9, 2, 4, 5].map((i) => posts[i])
    : posts.filter((x) => x !== post).slice(0, 2);
  return (
    <section className="detail">
      <aside>
        <h2>Recent blog posts</h2>
        {related.map((item, i) => (
          <Card item={item} key={i} dated />
        ))}
      </aside>
      <div>
        <article className="story">
          <small>Sunday , 1 Jan 2023</small>
          <h1>{post.title}</h1>
          {full ? (
            article.map(({ src, height, text, kind: Tag }, i) =>
              i === 0 ? (
                <div key={i} className="crop">
                  <img src={src} alt={post.title} />
                </div>
              ) : src ? (
                <img
                  key={i}
                  style={{ aspectRatio: "778/" + height }}
                  src={src}
                  alt={i ? article[i + 1].text : post.title}
                />
              ) : (
                <Tag key={i}>{text}</Tag>
              ),
            )
          ) : (
            <>
              <img src={post.src} alt="" />
              <p>{post.summary}</p>
            </>
          )}
          <Tags item={post} />
        </article>
        <Signup />
      </div>
    </section>
  );
}
