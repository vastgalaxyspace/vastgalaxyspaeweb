import { SiteFooter } from "@/components/SiteFooter";

export default function Contact() {
  return (
    <>
      <main className="contact-page">
        <section className="container contact-hero">
          <h1>You Have a Problem. Let&apos;s Talk.</h1>
          <p>Tell us what you&apos;re building or what&apos;s broken.</p>
        </section>

        <section className="container contact-grid">
          <form className="contact-form">
            <div className="form-row">
              <label>
                Name
                <input placeholder="Jane Doe" />
              </label>
              <label>
                Email
                <input placeholder="jane@example.com" type="email" />
              </label>
            </div>
            <label>
              Company
              <input placeholder="Optional" />
            </label>
            <label>
              What&apos;s Your Problem?
              <textarea placeholder="Describe the technical challenge..." />
            </label>
            <button className="solid-button form-button" type="button">Send Message  &gt;</button>
          </form>

          <aside className="contact-aside">
            <article className="contact-info">
              <span className="contact-icon">[]</span>
              <div>
                <p>Direct Comms</p>
                <h2>hello@vastgalaxyspace.com</h2>
              </div>
            </article>
            <article className="contact-info">
              <span className="contact-icon">O</span>
              <div>
                <p>Location</p>
                <h2>Remote / Worldwide</h2>
              </div>
            </article>
            <article className="response-card">
              <span className="contact-icon">C</span>
              We typically respond within <strong>24 hours.</strong>
            </article>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
