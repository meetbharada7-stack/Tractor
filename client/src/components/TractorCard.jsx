import React from "react";
export default function TractorCard({ tractor, onEdit, onDelete }) {
  return (
    <article className="tractor-card">
      <div className="tractor-photo">
        {tractor.imageUrl ? (
          <img src={tractor.imageUrl} alt={`${tractor.brand} ${tractor.model}`} />
        ) : (
          <span aria-hidden="true">🚜</span>
        )}
        <span className="condition-tag">{tractor.condition}</span>
      </div>
      <div className="tractor-details">
        <p className="eyebrow">{tractor.brand} · {tractor.year}</p>
        <h3>{tractor.model}</h3>
        <p className="tractor-location">⌖ {tractor.location}</p>
        <div className="tractor-specs">
          <span>{tractor.horsepower} HP</span>
          <span>{tractor.year} model</span>
        </div>
        <div className="tractor-card-bottom">
          <strong>₹{Number(tractor.price).toLocaleString("en-IN")}</strong>
          {onEdit && (
            <div className="card-actions">
              <button className="text-button" onClick={() => onEdit(tractor)}>Edit</button>
              <button className="text-button delete-button" onClick={() => onDelete(tractor._id)}>Delete</button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

