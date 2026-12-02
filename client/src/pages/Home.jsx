import React,{ useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TractorCard from "../components/TractorCard.jsx";
import { requestTractors } from "../api.js";

export default function Home() {
  const [tractors, setTractors] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    requestTractors()
      .then((items) => setTractors(items.slice(0, 3)))
      .catch((problem) => setError(problem.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow light-eyebrow">THE RIGHT TRACTOR CHANGES EVERYTHING</p>
          <h1>Ready for the<br /><em>next season.</em></h1>
          <p className="hero-description">
            Find dependable tractors for every field, every farm, and every new beginning.
          </p>
          <Link className="button button-light" to="/inventory">Explore tractors <span>→</span></Link>
        </div>
        <div className="hero-note">
          <span>01 / 03</span>
          <p>Built for the<br />long run.</p>
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GOOD MACHINES, FOUND</p>
            <h2>Featured tractors</h2>
          </div>
          <Link className="arrow-link" to="/inventory">View all tractors <span>↗</span></Link>
        </div>
        {error ? <p className="message error-message">{error}</p> : null}
        {loading && <p className="message">Loading featured tractors…</p>}
        {tractors.length ? (
          <div className="tractor-grid">
            {tractors.map((tractor) => <TractorCard key={tractor._id} tractor={tractor} />)}
          </div>
        ) : !error && !loading ? (
          <div className="empty-note">Your next tractor could be the first one listed. Check back soon.</div>
        ) : null}
      </section>

      <section className="promise-strip">
        <div><span>01</span><strong>Honest listings</strong><p>Clear details, no guesswork.</p></div>
        <div><span>02</span><strong>Made for the field</strong><p>Machines chosen for real work.</p></div>
        <div><span>03</span><strong>Local connections</strong><p>Find tractors close to home.</p></div>
      </section>
    </>
  );
}

