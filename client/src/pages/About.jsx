import React from "react";
export default function About() {
  return (
    <section className="section page-section about-layout">
      <div>
        <p className="eyebrow">OUR STORY</p>
        <h1 className="page-title">A good day starts in the field.</h1>
      </div>
      <div className="about-copy">
        <p>
          Field &amp; Found is a simple place to discover tractors for sale. We believe finding the
          right machine should feel clear, personal, and uncomplicated.
        </p>
        <p>
          Browse listings by brand and condition, compare the details, and get in touch with the
          seller to take the next step. Every farm has a story; the right tractor helps write it.
        </p>
        <div className="about-stat"><strong>Built with care.</strong><span>For the people who keep us growing.</span></div>
      </div>
    </section>
  );
}

