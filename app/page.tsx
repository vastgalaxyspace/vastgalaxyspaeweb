import Link from "next/link";
import { IconBox } from "@/components/IconBox";
import { SiteFooter } from "@/components/SiteFooter";

const capabilities = [
  {
    icon: "AI",
    title: "AI Products",
    text: "RAG systems, LLMs, custom AI pipelines engineered for specific enterprise bottlenecks."
  },
  {
    icon: "<>",
    title: "Websites",
    text: "Fast, modern, purpose-built web experiences optimized for performance and minimal latency."
  },
  {
    icon: "[]",
    title: "Apps",
    text: "Mobile and web applications built to scale, focusing on robust architecture and flawless UX."
  }
];

export default function Home() {
  return (
    <>
      <main>
        <section className="home-hero">
          <div className="container hero-center">
            <h1>
              We Don&apos;t Just Build Software.
              <span>We Solve Problems.</span>
            </h1>
            <p>
              VastGalaxySpace is a team of builders, innovators, and problem solvers. From AI
              to apps - if you have a challenge, we have a solution.
            </p>
            <div className="button-row">
              <Link className="solid-button" href="/services">Explore Our Work</Link>
              <Link className="outline-button" href="/contact">Talk To Us</Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <h2 className="section-title">System Capabilities</h2>
          <div className="capability-grid">
            {capabilities.map((item) => (
              <article className="card" key={item.title}>
                <IconBox>{item.icon}</IconBox>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="split-band">
          <div className="container split-two">
            <div>
              <h2 className="large-kicker">Builders First.<br />Always.</h2>
              <span className="blue-rule" />
            </div>
            <article className="statement-card">
              We don&apos;t believe in templated solutions for complex problems. True engineering
              requires stripping a challenge down to its core mechanics and building custom,
              scalable architecture to solve it. Whether we are deploying advanced AI models or
              crafting high-performance web applications, our approach is rigorous, technical,
              and uncompromising.
            </article>
          </div>
        </section>

        <section className="cta-section container">
          <div className="cta-panel">
            <h2>Got a problem? Let&apos;s build the solution together.</h2>
            <Link className="solid-button" href="/contact">Get In Touch</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
