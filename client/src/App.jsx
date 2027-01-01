import React, { useEffect, useState } from 'react';
import PropertyForm from './components/PropertyForm.jsx';
import PropertyCard from './components/PropertyCard.jsx';
import { request } from './api.js';
import { monthlyTotal, filterProperties, rupees } from './budget.mjs';

export default function App() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState('');
  const [budget, setBudget] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('Newest');
  const [editing, setEditing] = useState(null);
  const [formKey, setFormKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function loadProperties() {
    setLoading(true);
    setError('');
    try {
      const data = await request('/properties');
      setProperties(data);
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadProperties(); }, []);

  function resetForm() {
    setEditing(null);
    setFormKey((key) => key + 1);
  }

  async function saveProperty(data) {
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const path = editing ? `/properties/${editing._id}` : '/properties';
      const saved = await request(path, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(data) });
      if (editing) {
        setProperties((items) => items.map((property) => property._id === saved._id ? saved : property));
        setNotice('Property updated.');
      } else {
        setProperties((items) => [saved, ...items]);
        setNotice('Property added.');
      }
      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function editProperty(property) {
    setEditing(property);
    setFormKey((key) => key + 1);
    document.getElementById('form-panel').scrollIntoView({ behavior: 'smooth' });
  }

  async function deleteProperty(property) {
    if (!window.confirm(`Delete ${property.name}?`)) return;
    setError('');
    setNotice('');
    try {
      await request(`/properties/${property._id}`, { method: 'DELETE' });
      setProperties((items) => items.filter((item) => item._id !== property._id));
      if (editing?._id === property._id) resetForm();
      setNotice('Property deleted.');
    } catch (err) {
      setError(err.message);
    }
  }

  const visibleProperties = filterProperties(properties, search, budget, status);
  if (sort === 'Lowest monthly cost') visibleProperties.sort((a, b) => monthlyTotal(a) - monthlyTotal(b));
  const lowestCost = visibleProperties.length ? Math.min(...visibleProperties.map(monthlyTotal)) : null;
  const shortlisted = properties.filter((property) => property.status === 'Shortlisted').length;
  const average = properties.length ? properties.reduce((sum, property) => sum + monthlyTotal(property), 0) / properties.length : 0;

  return (
    <>
      <header className="header"><div className="header-inner"><div className="brand"><span className="brand-mark">R</span><div>Renting<span>PG & rental tracker</span></div></div><a href="#form-panel" className="header-link">Add property +</a></div></header>
      <main className="main">
        <section className="intro"><div><h1>Find a place that fits your budget.</h1><p>Keep your accommodation options, costs and decisions in one place.</p></div><div className="currency-note">All costs in INR (?)</div></section>
        <section className="stats" aria-label="Property summary"><div><span>Saved properties</span><strong>{properties.length}</strong></div><div><span>Shortlisted</span><strong>{shortlisted}</strong></div><div><span>Average monthly cost</span><strong>{rupees(average)}</strong></div></section>
        {error && <div className="message error" role="alert">{error} <button className="text-button" onClick={loadProperties}>Reload list</button></div>}
        {notice && <div className="message success" role="status">{notice}</div>}
        <div className="workspace">
          <aside className="form-panel" id="form-panel"><PropertyForm key={formKey} property={editing} onSave={saveProperty} onCancel={resetForm} saving={saving} /></aside>
          <section className="listing-panel"><div className="listing-heading"><div><h2>My properties</h2><p>{visibleProperties.length} matching {visibleProperties.length === 1 ? 'property' : 'properties'}</p></div><button className="text-button" onClick={() => { setSearch(''); setBudget(''); setStatus('All'); setSort('Newest'); }}>Clear filters</button></div>
            <div className="filters"><label>Search<input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, city or area" /></label><label>Max monthly budget (?)<input type="number" min="0" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="Any budget" /></label><label>Status<select value={status} onChange={(e) => setStatus(e.target.value)}><option>All</option><option>Considering</option><option>Shortlisted</option><option>Visited</option></select></label><label>Sort<select value={sort} onChange={(e) => setSort(e.target.value)}><option>Newest</option><option>Lowest monthly cost</option></select></label></div>
            {loading ? <div className="empty">Loading properties.</div> : visibleProperties.length === 0 ? <div className="empty"><h3>{properties.length === 0 ? 'Start with your first property' : 'No matching properties'}</h3><p>{properties.length === 0 ? 'Add a PG or rental using the form to compare its real monthly cost.' : 'Try changing the search or budget filters.'}</p></div> : <div className="properties">{visibleProperties.map((property) => <PropertyCard key={property._id} property={property} cheapest={monthlyTotal(property) === lowestCost} onEdit={editProperty} onDelete={deleteProperty} />)}</div>}
          </section>
        </div>
      </main>
      
    </>
  );
}

