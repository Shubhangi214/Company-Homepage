import { useEffect } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export default function Services() {
  useEffect(() => {
    document.title = 'Services — Acme Corp';
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="section container">
          <h1>Our Services</h1>
          <p className="lead">
            From strategy to execution, we bring disciplined engineering and design to
            every engagement.
          </p>
        </section>

        <section className="features container">
          <div className="grid">
            <article className="card">
              <h3>Discovery & Strategy</h3>
              <p>
                Workshops, roadmaps, and product planning aligned to measurable outcomes.
              </p>
            </article>
            <article className="card">
              <h3>Design & Prototyping</h3>
              <p>UX research, visual design, and rapid prototyping for validation.</p>
            </article>
            <article className="card">
              <h3>Full-Stack Development</h3>
              <p>
                Modern web and mobile apps built for performance, accessibility, and scale.
              </p>
            </article>
            <article className="card">
              <h3>Cloud & Platform</h3>
              <p>
                Infrastructure as code, CI/CD, observability, and cost optimization.
              </p>
            </article>
            <article className="card">
              <h3>Support & Enablement</h3>
              <p>Training, documentation, and continuous improvement practices.</p>
            </article>
            <article className="card">
              <h3>Security & Compliance</h3>
              <p>Threat modeling, testing, and governance to protect your business.</p>
            </article>
          </div>
        </section>
      </main>
      <Footer
        links={[
          { to: '/about', label: 'About' },
          { to: '/services', label: 'Services', current: true },
          { to: '/contact', label: 'Contact' },
        ]}
      />
    </>
  );
}
