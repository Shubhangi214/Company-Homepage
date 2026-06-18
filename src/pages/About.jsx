import { useEffect } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export default function About() {
  useEffect(() => {
    document.title = 'About — Acme Corp';
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="section container">
          <h1>About Acme Corp</h1>
          <p className="lead">
            We are a multidisciplinary team of strategists, designers, and engineers
            dedicated to building high-quality digital products. Since our founding, we
            have partnered with startups and enterprises to deliver outcomes that matter.
          </p>
        </section>

        <section className="features container">
          <div className="grid">
            <article className="card">
              <h3>Our Mission</h3>
              <p>
                Empower organizations through thoughtful technology that is accessible,
                secure, and sustainable.
              </p>
            </article>
            <article className="card">
              <h3>Our Values</h3>
              <p>
                Craft, candor, and collaboration. We communicate clearly and pursue
                excellence with humility.
              </p>
            </article>
            <article className="card">
              <h3>Our Team</h3>
              <p>
                Experienced specialists who care deeply about the details and the bigger
                picture.
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer
        links={[
          { to: '/', label: 'Home' },
          { to: '/services', label: 'Services' },
          { to: '/contact', label: 'Contact' },
        ]}
      />
    </>
  );
}
