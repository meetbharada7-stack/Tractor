import React ,{ useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <section className="section contact-layout page-section">
      <div>
        <p className="eyebrow">GET IN TOUCH</p>
        <h1 className="page-title">Let’s talk tractors.</h1>
        <p className="page-intro">Have a question about a listing? Send us a note and we’ll be in touch.</p>
        <p className="contact-detail">hello@fieldandfound.example<br />Monday–Saturday, 9am–5pm</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Your name<input name="name" required placeholder="Your name" /></label>
        <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
        <label>How can we help?<textarea name="message" rows="5" required placeholder="Tell us what you’re looking for…" /></label>
        <button className="button" type="submit">Send message <span>→</span></button>
        {sent && <p className="success-message" role="status">Form submitted. This demo does not send messages yet.</p>}
      </form>
    </section>
  );
}

