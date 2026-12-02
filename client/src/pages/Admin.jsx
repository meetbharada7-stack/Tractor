import React ,{ useEffect, useState } from "react";
import TractorCard from "../components/TractorCard.jsx";
import { requestTractors } from "../api.js";

const blankTractor = {
  brand: "",
  model: "",
  year: new Date().getFullYear(),
  price: "",
  horsepower: "",
  condition: "Used",
  location: "",
  description: "",
  imageUrl: ""
};

export default function Admin() {
  const [tractors, setTractors] = useState([]);
  const [form, setForm] = useState(blankTractor);
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadTractors() {
    try {
      setTractors(await requestTractors());
      setError("");
    } catch (problem) {
      setError(problem.message);
    }
  }

  useEffect(() => {
    loadTractors();
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function editTractor(tractor) {
    setEditingId(tractor._id);
    setForm({
      brand: tractor.brand,
      model: tractor.model,
      year: tractor.year,
      price: tractor.price,
      horsepower: tractor.horsepower,
      condition: tractor.condition,
      location: tractor.location,
      description: tractor.description,
      imageUrl: tractor.imageUrl || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearForm() {
    setEditingId("");
    setForm({ ...blankTractor, year: new Date().getFullYear() });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    const body = {
      ...form,
      year: Number(form.year),
      price: Number(form.price),
      horsepower: Number(form.horsepower)
    };
    try {
      await requestTractors(editingId ? `/${editingId}` : "", {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(body)
      });
      setNotice(editingId ? "Tractor listing updated." : "Tractor listing added.");
      clearForm();
      await loadTractors();
    } catch (problem) {
      setError(problem.message);
    }
  }

  async function deleteTractor(id) {
    if (!window.confirm("Delete this tractor listing?")) return;
    try {
      await requestTractors(`/${id}`, { method: "DELETE" });
      setNotice("Tractor listing deleted.");
      await loadTractors();
      if (editingId === id) clearForm();
    } catch (problem) {
      setError(problem.message);
    }
  }

  return (
    <section className="section page-section">
      <p className="eyebrow">DEMO ADMIN · NO LOGIN REQUIRED</p>
      <h1 className="page-title">Manage inventory.</h1>
      <p className="page-intro">Add a listing, update its details, or remove a sold tractor.</p>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit tractor" : "Add a tractor"}</h2>
        <div className="form-grid">
          <label>Brand<input name="brand" value={form.brand} onChange={handleChange} required placeholder="Mahindra" /></label>
          <label>Model<input name="model" value={form.model} onChange={handleChange} required placeholder="575 DI" /></label>
          <label>Year<input name="year" type="number" min="1950" value={form.year} onChange={handleChange} required /></label>
          <label>Price (₹)<input name="price" type="number" min="1" value={form.price} onChange={handleChange} required placeholder="650000" /></label>
          <label>Horsepower<input name="horsepower" type="number" min="1" value={form.horsepower} onChange={handleChange} required placeholder="45" /></label>
          <label>Condition
            <select name="condition" value={form.condition} onChange={handleChange}>
              <option>Used</option><option>New</option>
            </select>
          </label>
          <label>Location<input name="location" value={form.location} onChange={handleChange} required placeholder="Ahmedabad, Gujarat" /></label>
          <label>Photo URL <span className="optional-note">(optional)</span><input name="imageUrl" type="url" value={form.imageUrl} onChange={handleChange} placeholder="https://…" /></label>
          <label className="wide-field">Description<textarea name="description" rows="3" value={form.description} onChange={handleChange} required placeholder="Tell buyers about this tractor…" /></label>
        </div>
        <div className="form-buttons">
          <button className="button" type="submit">{editingId ? "Save changes" : "Add listing"} <span>→</span></button>
          {editingId && <button className="button button-outline" type="button" onClick={clearForm}>Cancel edit</button>}
        </div>
        {error && <p className="error-message" role="alert">{error}</p>}
        {notice && <p className="success-message" role="status">{notice}</p>}
      </form>

      <div className="section-heading inventory-heading">
        <div><p className="eyebrow">CURRENT LISTINGS</p><h2>{tractors.length} tractors</h2></div>
      </div>
      {tractors.length === 0 ? <div className="empty-note">No listings yet. Use the form above to add one.</div> : (
        <div className="tractor-grid">
          {tractors.map((tractor) => (
            <TractorCard key={tractor._id} tractor={tractor} onEdit={editTractor} onDelete={deleteTractor} />
          ))}
        </div>
      )}
    </section>
  );
}

