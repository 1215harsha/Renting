import React from 'react';
import { monthlyTotal, firstMonthTotal, rupees } from '../budget.mjs';

export default function PropertyCard({ property, cheapest, onEdit, onDelete }) {
  return (
    <article className="property-card">
      <div className="property-top"><span className="type-tag">{property.type}</span><span className={`status ${property.status.toLowerCase()}`}>{property.status}</span></div>
      <h3>{property.name}</h3><p className="location">{property.area}, {property.city}</p>
      <div className="cost-line"><div><span>Monthly estimate</span><strong>{rupees(monthlyTotal(property))}</strong></div>{cheapest && <span className="best-tag">Lowest cost</span>}</div>
      <dl className="cost-details"><div><dt>Rent</dt><dd>{rupees(property.rent)}</dd></div><div><dt>Food</dt><dd>{rupees(property.food)}</dd></div><div><dt>Utilities</dt><dd>{rupees(property.utilities)}</dd></div><div><dt>Deposit</dt><dd>{rupees(property.deposit)}</dd></div></dl>
      <div className="move-in"><span>First month + deposit</span><strong>{rupees(firstMonthTotal(property))}</strong></div>
      {property.notes && <p className="notes">{property.notes}</p>}
      <div className="card-actions"><button className="secondary" onClick={() => onEdit(property)}>Edit</button><button className="delete" onClick={() => onDelete(property)}>Delete</button></div>
    </article>
  );
}
