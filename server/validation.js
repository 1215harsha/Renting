// Check the incoming data before saving it in MongoDB.
function validateProperty(data) {
  if (!data || typeof data !== 'object') return 'Enter property details.';

  if (typeof data.name !== 'string' || !data.name.trim() || data.name.length > 100) {
    return 'Enter a property name (up to 100 characters).';
  }
  if (typeof data.city !== 'string' || !data.city.trim() || data.city.length > 60) {
    return 'Enter a city (up to 60 characters).';
  }
  if (typeof data.area !== 'string' || !data.area.trim() || data.area.length > 100) {
    return 'Enter an area (up to 100 characters).';
  }
  if (data.type !== 'PG' && data.type !== 'Rental') return 'Choose PG or Rental.';

  const costs = ['rent', 'food', 'utilities', 'deposit'];
  for (const field of costs) {
    if (typeof data[field] !== 'number' || !Number.isFinite(data[field]) || data[field] < 0) {
      return `${field} must be a valid non-negative number.`;
    }
  }

  const statuses = ['Considering', 'Shortlisted', 'Visited'];
  if (!statuses.includes(data.status)) return 'Choose a valid status.';
  if (typeof data.notes !== 'string' || data.notes.length > 500) return 'Notes must be under 500 characters.';

  return '';
}

module.exports = validateProperty;
