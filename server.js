const express = require('express');
const app = express();
const path = require('path');

// Serve static files from current folder
app.use(express.static(path.join(__dirname)));
app.use(express.json());

// Sample products
let products = [
  { name: "Laptop", category: "Electronics", quantity: 15, price: 750, supplier: "TechCorp", sales: 20, orders: 5 },
  { name: "Chair", category: "Furniture", quantity: 5, price: 50, supplier: "FurniCo", sales: 30, orders: 2 },
  { name: "Notebook", category: "Stationery", quantity: 50, price: 2, supplier: "OfficeSupplies", sales: 100, orders: 10 }
];

// Get product by name
app.get('/products/:name', (req, res) => {
  const name = req.params.name.toLowerCase();
  const product = products.find(p => p.name.toLowerCase() === name);
  if(product) res.json(product);
  else res.json({ error: 'Product not found' });
});

// Automatically serve index.html on root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
