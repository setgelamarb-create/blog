import { Card, Grid } from "./cards";
import { posts } from "./data";
import Link from "next/link";
export default async function Home({ searchParams }) {
  const page = Number((await searchParams).page) === 2 ? 2 : 1;
  return (
    <>
      <h1 className="hero">THE BLOG</h1>
      <section>
        <h2>Recent blog posts</h2>
        <div className="recent">
          <Card item={posts[0]} type="lead" />
          <div className="stack">
            {posts.slice(1, 3).map((item) => (
              <Card item={item} key={item.slug} type="compact" />
            ))}
          </div>
        </div>
      </section>
      <section>
        <Card item={posts[3]} type="wide" />
      </section>
      <Grid items={page === 1 ? posts.slice(4) : posts.slice(0, 4)} />
      <div className="pager">
        {[0, 1, 2, 3].map((i) => {
          const target = i === 0 ? page - 1 : i === 3 ? page + 1 : i;
          const label =
            i === 0 ? (
              <>
                <img className="light" src="/169ead33ca7559a1.svg" alt="" />
                <img className="dark" src="/2641a4f635157095.svg" alt="" />
                Previous
              </>
            ) : i === 3 ? (
              <>
                Next
                <img className="light" src="/871047616691e28b.svg" alt="" />
                <img className="dark" src="/bfad75d99f707c34.svg" alt="" />
              </>
            ) : (
              i
            );
          return target < 1 || target > 2 ? (
            <span key={i}>{label}</span>
          ) : (
            <Link
              key={i}
              aria-current={page === i ? "page" : undefined}
              href={"/?page=" + target + "#all"}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </>
  );
}
