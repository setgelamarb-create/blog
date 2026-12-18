import { projects } from "../../data";
import { Tags } from "../../cards";
import { notFound } from "next/navigation";
export default async function Project({ params }) {
  const { slug } = await params;
  const item = projects.find((x) => x.slug === slug);
  if (!item) notFound();
  return (
    <section className="story">
      <h1>{item.title}</h1>
      <img src={item.src} alt={item.title} />
      <p>{item.summary}</p>
      <Tags item={item} />
    </section>
  );
}
