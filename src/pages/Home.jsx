import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export default function Home() {
  useEffect(() => {
    document.title = 'Acme Corp — Innovative Solutions';
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container">
            <h1>Building dependable software for modern businesses</h1>
            <p>
              We help organizations deliver secure, scalable, and delightful digital
              experiences. Partner with a team that values clarity, craft, and measurable
              results.
            </p>
            <div className="cta-row">
              <Link className="button primary" to="/services">
                Explore Services
              </Link>
              <Link className="button ghost" to="/about">
                Learn About Us
              </Link>
            </div>
          </div>
        </section>

        <section className="features container">
          <div className="grid">
            <article className="card">
              <h3>Strategy & Consulting</h3>
              <p>
                Align technology with business goals using actionable roadmaps and
                ROI-focused planning.
              </p>
            </article>
            <article className="card">
              <h3>Product Development</h3>
              <p>
                Ship robust web and mobile apps powered by modern stacks and sound
                engineering.
              </p>
            </article>
            <article className="card">
              <h3>Cloud & DevOps</h3>
              <p>
                Automate delivery, improve reliability, and scale confidently with
                cloud-native tooling.
              </p>
            </article>
          </div>
        </section>

        <section className="section container">
          <h2>Why partner with Acme</h2>
          <p className="lead">
            Our process is transparent and outcomes-driven. We collaborate closely,
            iterate quickly, and measure success by the value we create for your
            customers and teams.
          </p>
        </section>
      </main>
      <Footer
        links={[
          { to: '/about', label: 'About' },
          { to: '/services', label: 'Services' },
          { to: '/contact', label: 'Contact' },
        ]}
      />
    </>
  );
}
