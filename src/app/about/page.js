import { bio, lists, portrait } from "../data";
export default function About() {
  return (
    <>
      <h1 className="hero about">John Doe</h1>
      <section className="bio">
        <img className="cover" src={portrait} alt="John Doe" />
        <h2>About Me</h2>
        <p>{bio}</p>
        {lists.map((list, i) => (
          <div key={i}>
            <h2>{["Skills", "Experience", "Education"][i]}:</h2>
            <ul>
              {list.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
