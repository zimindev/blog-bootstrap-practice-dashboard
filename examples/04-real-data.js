async function loadOrders() {
  const response = await fetch('/api/orders?status=new');
  if (!response.ok) throw new Error('Orders did not load');
  return response.json();
}
