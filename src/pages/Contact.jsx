import { useEffect } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact — Acme Corp';
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    alert("Thanks! We'll be in touch.");
  }

  return (
    <>
      <Header />
      <main>
        <section className="section container">
          <h1>Contact Us</h1>
          <p className="lead">
            We&apos;d love to hear from you. Send us a message and our team will respond
            within one business day.
          </p>
        </section>

        <section className="section container">
          <form className="grid" onSubmit={handleSubmit}>
            <div className="card" style={{ gridColumn: 'span 12' }}>
              <div
                className="grid"
                style={{ gridTemplateColumns: 'repeat(12, 1fr)', gap: '1rem' }}
              >
                <div style={{ gridColumn: 'span 12' }}>
                  <label htmlFor="name">Full Name</label>
                  <br />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    style={{
                      width: '100%',
                      padding: '.65rem .75rem',
                      border: '1px solid #e5e7eb',
                      borderRadius: '.5rem',
                    }}
                  />
                </div>
                <div style={{ gridColumn: 'span 12' }}>
                  <label htmlFor="email">Email</label>
                  <br />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    style={{
                      width: '100%',
                      padding: '.65rem .75rem',
                      border: '1px solid #e5e7eb',
                      borderRadius: '.5rem',
                    }}
                  />
                </div>
                <div style={{ gridColumn: 'span 12' }}>
                  <label htmlFor="message">Message</label>
                  <br />
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    style={{
                      width: '100%',
                      padding: '.65rem .75rem',
                      border: '1px solid #e5e7eb',
                      borderRadius: '.5rem',
                    }}
                  />
                </div>
                <div style={{ gridColumn: 'span 12' }}>
                  <button className="button primary" type="submit">
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </form>
        </section>
      </main>
      <Footer
        links={[
          { to: '/about', label: 'About' },
          { to: '/services', label: 'Services' },
          { to: '/contact', label: 'Contact', current: true },
        ]}
      />
    </>
  );
}
