import { IconBox } from "@/components/IconBox";
import { SiteFooter } from "@/components/SiteFooter";

const protocols = [
  {
    icon: "W",
    title: "Builder Mindset",
    text: "We engineer from the ground up. No black boxes, no shortcuts. Just solid architecture designed for scale."
  },
  {
    icon: "O",
    title: "Innovation First",
    text: "We create new things, not copies. Pushing the boundaries of what's possible in high-tech environments."
  },
  {
    icon: "+",
    title: "Problem Solvers",
    text: "Your challenge is our starting point. We deploy targeted solutions to complex, systemic issues."
  }
];

const crew = [
  ["Alex Mercer", "Lead Architect"],
  ["Sarah Chen", "Systems Engineer"],
  ["Marcus Vance", "Data Science Lead"],
  ["Elena Rostova", "Product Vision"]
];

export default function About() {
  return (
    <>
      <main className="grid-page">
        <section className="container page-hero">
          <h1>We Are <span>VastGalaxySpace</span></h1>
          <p>
            Engineering the future from the void up. We operate at the intersection of deep tech
            and pragmatic problem-solving, building high-performance systems for complex environments.
          </p>
        </section>

        <section className="container">
          <div className="mission-panel">
            <h2>Our mission is to <span>innovate</span>, <span>build</span>, and <span>solve</span> - not just ship products.</h2>
          </div>
        </section>

        <section className="container section">
          <p className="label">Core Protocols</p>
          <div className="three-grid">
            {protocols.map((item) => (
              <article className="card tall-card" key={item.title}>
                <IconBox>{item.icon}</IconBox>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container section crew-section">
          <p className="label">The Crew</p>
          <div className="crew-grid">
            {crew.map(([name, role]) => (
              <article className="crew-card" key={name}>
                <div className="portrait" />
                <h3>{name}</h3>
                <p>{role}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
