import React, { useState } from 'react';
import { monthlyTotal, firstMonthTotal, rupees } from '../budget.mjs';

const emptyForm = {
  name: '', type: 'PG', city: '', area: '', rent: '', food: '0',
  utilities: '0', deposit: '0', status: 'Considering', notes: ''
};

export default function PropertyForm({ property, onSave, onCancel, saving }) {
  const [form, setForm] = useState(property || emptyForm);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave({ ...form, name: form.name.trim(), city: form.city.trim(), area: form.area.trim(),
      rent: Number(form.rent), food: Number(form.food), utilities: Number(form.utilities), deposit: Number(form.deposit) });
  }

  return (
    <form className="property-form" onSubmit={handleSubmit}>
      <div className="form-heading"><div><h2>{property ? 'Edit property' : 'Add a property'}</h2><p>Enter the costs you expect to pay.</p></div></div>
      <label>Property name<input name="name" value={form.name} onChange={handleChange} maxLength="100" placeholder="e.g. Green View PG" required /></label>
      <div className="form-row">
        <label>Type<select name="type" value={form.type} onChange={handleChange}><option>PG</option><option>Rental</option></select></label>
        <label>Status<select name="status" value={form.status} onChange={handleChange}><option>Considering</option><option>Shortlisted</option><option>Visited</option></select></label>
      </div>
      <div className="form-row">
        <label>City<input name="city" value={form.city} onChange={handleChange} maxLength="60" placeholder="Bengaluru" required /></label>
        <label>Area<input name="area" value={form.area} onChange={handleChange} maxLength="100" placeholder="BTM Layout" required /></label>
      </div>
      <div className="form-row">
        <label>Monthly rent (INR)<input type="number" name="rent" value={form.rent} onChange={handleChange} min="0" step="0.01" placeholder="8000" required /></label>
        <label>Food / month (INR)<input type="number" name="food" value={form.food} onChange={handleChange} min="0" step="0.01" required /></label>
      </div>
      <div className="form-row">
        <label>Utilities / month (INR)<input type="number" name="utilities" value={form.utilities} onChange={handleChange} min="0" step="0.01" required /></label>
        <label>One-time deposit (INR)<input type="number" name="deposit" value={form.deposit} onChange={handleChange} min="0" step="0.01" required /></label>
      </div>
      <label>Notes <span className="optional">(optional)</span><textarea name="notes" value={form.notes} onChange={handleChange} maxLength="500" rows="3" placeholder="Food included, distance to office, contact details..." /></label>
      <div className="estimate"><div><span>Monthly total</span><strong>{rupees(monthlyTotal(form))}</strong></div><div><span>First month + deposit</span><strong>{rupees(firstMonthTotal(form))}</strong></div></div>
      <div className="form-actions"><button className="primary" type="submit" disabled={saving}>{saving ? 'Saving...' : property ? 'Save changes' : 'Save property'}</button>{property && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}</div>
    </form>
  );
}
