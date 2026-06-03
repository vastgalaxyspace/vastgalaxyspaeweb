import Link from "next/link";
import { IconBox } from "@/components/IconBox";
import { SiteFooter } from "@/components/SiteFooter";

const serviceBlocks = [
  {
    title: "AI Solutions",
    icon: "AI",
    image: "ai",
    caption: "System Online",
    text: "Deploy intelligent architectures that automate, analyze, and adapt. We build custom intelligence layers tailored to your operational data.",
    items: ["RAG (Retrieval-Augmented Generation)", "Custom LLM Integrations", "AI Agents & Automation", "Scalable Data Pipelines"],
    reverse: false
  },
  {
    title: "Web Development",
    icon: "[]",
    image: "web",
    caption: "Protocol Active",
    text: "High-performance digital surfaces engineered for speed, accessibility, and conversion. Built on modern, resilient frameworks.",
    items: ["Corporate & Startup Sites", "High-End Portfolios", "Full-Stack Web Applications", "Performance-First Architecture"],
    reverse: true
  },
  {
    title: "App Development",
    icon: "::",
    image: "app",
    caption: "Mobile Matrix",
    text: "Native and cross-platform applications designed for flawless execution. We build the interfaces that command your underlying systems.",
    items: ["Mobile (iOS/Android)", "Command Dashboards", "Robust API Design", "Scalable Cloud Architecture"],
    reverse: false
  }
];

export default function Services() {
  return (
    <>
      <main className="grid-page">
        <section className="container page-title-center">
          <h1>What We Build</h1>
          <p>
            Precision-engineered digital solutions for the modern frontier. We specialize in
            robust, scalable architectures that push the boundaries of what&apos;s possible.
          </p>
        </section>

        <section className="container service-stack">
          {serviceBlocks.map((block) => (
            <div className={`service-row ${block.reverse ? "reverse" : ""}`} key={block.title}>
              <div className={`media-panel ${block.image}`}>
                <span><IconBox>{block.icon}</IconBox>{block.caption}</span>
              </div>
              <div className="service-copy">
                <div className="heading-with-icon">
                  <IconBox>{block.icon}</IconBox>
                  <h2>{block.title}</h2>
                </div>
                <p>{block.text}</p>
                <div className="feature-list">
                  {block.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="container cta-section compact">
          <div className="cta-panel">
            <h2>Don&apos;t see exactly what you need?</h2>
            <p>We engineer custom solutions for unique operational requirements.</p>
            <Link className="solid-button pale" href="/contact">Contact Us -&gt;</Link>
          </div>
        </section>
      </main>
      <SiteFooter status />
    </>
  );
}
