import Link from "next/link";
import { IconBox } from "@/components/IconBox";
import { SiteFooter } from "@/components/SiteFooter";

const products = [
  [
    "AI",
    "AI Products",
    "RAG systems, LLM integrations, agents, automations, and custom intelligence layers built around real operational problems."
  ],
  [
    "WEB",
    "Website Products",
    "High-performance marketing sites, corporate websites, startup pages, portfolios, and conversion-focused digital surfaces."
  ],
  [
    "APP",
    "App Products",
    "Mobile apps, web apps, internal dashboards, client portals, and workflow tools built for scale and daily use."
  ],
  [
    "~",
    "Custom Product Systems",
    "End-to-end product builds that combine AI, backend systems, frontend experiences, APIs, and automation into one practical solution."
  ],
  [
    "API",
    "Backend & Integrations",
    "Robust APIs, cloud architecture, third-party integrations, and data pipelines that keep your product connected and reliable."
  ],
  [
    "GO",
    "Product Consulting",
    "Technical strategy, product architecture, and build planning for teams that need a sharper path from idea to launch."
  ]
];

export default function Products() {
  return (
    <>
      <main>
        <section className="container product-hero">
          <h1>Products That Work For <span>Your Business</span></h1>
          <p>
            We build practical, production-ready apps, websites, AI systems, and custom
            digital products designed to solve concrete engineering and business challenges.
          </p>
        </section>

        <section className="container product-grid">
          {products.map(([icon, title, text], index) => (
            <article className={`card product-card ${index === 3 ? "wide" : ""}`} key={title}>
              <IconBox>{icon}</IconBox>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                {index === 3 ? <Link href="/contact">Explore Specs -&gt;</Link> : null}
              </div>
            </article>
          ))}
        </section>

        <section className="container product-note-wrap">
          <p className="product-note">
            Every product we build is designed around your problem - not a pre-packaged template.
          </p>
        </section>
      </main>
      <SiteFooter products />
    </>
  );
}
