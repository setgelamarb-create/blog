import Link from "next/link";
import { posts } from "./data";
export function Tags({ item, extra = false }) {
  const tags = [...item.tags];
  if (extra && [4, 6, 7, 9].includes(posts.indexOf(item)))
    tags.push("Presentation");
  return (
    <div className="tags">
      {tags.map((name, i) => (
        <span
          key={name}
          data-color={
            item === posts[1] && !i
              ? "Product"
              : item === posts[2] && !i
                ? "Software Development"
                : name === "Research" && [posts[1], posts[2]].includes(item)
                  ? "Presentation"
                  : name
          }
        >
          {name}
        </span>
      ))}
    </div>
  );
}
export function Card({ item, type = "", dated = false }) {
  const project = !item.date;
  const content = (
    <>
      {type === "wide" ? (
        <div className="crop">
          <img src={item.src} alt="" />
        </div>
      ) : (
        <img className="cover" src={item.src} alt="" />
      )}
      <div className="copy">
        {!project &&
          (dated ? (
            <small>Sunday , 1 Jan 2023</small>
          ) : (
            <>
              <small className="light">{item.date}</small>
              <small className="dark">Sunday , 1 Jan 2023</small>
            </>
          ))}
        <h3>
          {item.title}
          {type !== "compact" && (
            <span>
              <img className="light" src="/6d3828d4e0810078.svg" alt="" />
              <img className="dark" src="/c45258ce7dc6c7d2.svg" alt="" />
            </span>
          )}
        </h3>
        <p>
          {type === "wide" ? (
            <>
              A grid system is a design tool used to arrange content on a
              webpage.
              <span className="extended">
                {item.summary.slice(item.summary.indexOf(".") + 1)}
              </span>
            </>
          ) : (
            item.summary
          )}
        </p>
        {dated || project ? (
          <Tags item={item} extra />
        ) : (
          <>
            <div className="light">
              <Tags item={item} />
            </div>
            <div className="dark">
              <Tags item={item} extra />
            </div>
          </>
        )}
      </div>
    </>
  );
  return (
    <Link
      className={"card " + type}
      href={project ? "/projects/" + item.slug : "/blog/" + item.slug}
    >
      {content}
    </Link>
  );
}
export function Grid({ items, dated }) {
  return (
    <section id="all">
      <h2>All blog posts</h2>
      <div className="grid">
        {items.map((item) => (
          <Card key={item.slug} item={item} dated={dated} />
        ))}
      </div>
    </section>
  );
}
