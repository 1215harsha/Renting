// All amounts are in Indian rupees. A deposit is not a monthly expense.
export function monthlyTotal(property) {
  return Number(property.rent) + Number(property.food) + Number(property.utilities);
}

export function firstMonthTotal(property) {
  return monthlyTotal(property) + Number(property.deposit);
}

export function filterProperties(properties, search, budget, status) {
  const query = search.toLowerCase().trim();
  return properties.filter((property) => {
    const location = `${property.name} ${property.city} ${property.area}`.toLowerCase();
    const matchesSearch = location.includes(query);
    const matchesBudget = budget === '' || monthlyTotal(property) <= Number(budget);
    const matchesStatus = status === 'All' || property.status === status;
    return matchesSearch && matchesBudget && matchesStatus;
  });
}

export function rupees(amount) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(amount);
}
