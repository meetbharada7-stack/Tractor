import React,{ useEffect, useState } from "react";
import TractorCard from "../components/TractorCard.jsx";
import { requestTractors } from "../api.js";

export default function Inventory() {
  const [tractors, setTractors] = useState([]);
  const [brand, setBrand] = useState("");
  const [condition, setCondition] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const query = new URLSearchParams();
    if (brand.trim()) query.set("brand", brand.trim());
    if (condition) query.set("condition", condition);
    setLoading(true);
    setError("");
    requestTractors(`?${query.toString()}`)
      .then(setTractors)
      .catch((problem) => setError(problem.message))
      .finally(() => setLoading(false));
  }, [brand, condition]);

  return (
    <section className="section page-section">
      <p className="eyebrow">THE INVENTORY</p>
      <h1 className="page-title">Find your next tractor.</h1>
      <p className="page-intro">Straightforward listings to help you get back to what matters.</p>

      <div className="filters">
        <label>
          Search by brand
          <input value={brand} onChange={(event) => setBrand(event.target.value)} placeholder="Try Mahindra" />
        </label>
        <label>
          Condition
          <select value={condition} onChange={(event) => setCondition(event.target.value)}>
            <option value="">All tractors</option>
            <option value="New">New</option>
            <option value="Used">Used</option>
          </select>
        </label>
      </div>

      {loading && <p className="message">Loading tractors…</p>}
      {error && <p className="message error-message">{error}</p>}
      {!loading && !error && tractors.length === 0 && (
        <div className="empty-note">No tractors match yet. Try another search or visit again later.</div>
      )}
      {!loading && !error && tractors.length > 0 && (
        <div className="tractor-grid">
          {tractors.map((tractor) => <TractorCard key={tractor._id} tractor={tractor} />)}
        </div>
      )}
    </section>
  );
}

