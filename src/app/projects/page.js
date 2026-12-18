import { projects } from "../data";
import { Card } from "../cards";
export default function Projects() {
  return (
    <>
      <h1 className="hero projects">PROJECTS</h1>
      <section>
        <h2>List Project</h2>
        <div className="gallery">
          {projects.map((item) => (
            <Card item={item} key={item.slug} />
          ))}
        </div>
      </section>
    </>
  );
}
