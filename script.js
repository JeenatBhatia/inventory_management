const searchBtn = document.getElementById('searchBtn');
const productInput = document.getElementById('productInput');
const productResult = document.getElementById('productResult');

searchBtn.addEventListener('click', () => {
    const name = productInput.value;
    if(!name) return alert('Please enter a product name');

    fetch(`http://localhost:3000/products/${name}`)
    .then(res => {
        if(!res.ok) throw new Error('Product not found');
        return res.json();
    })
    .then(product => {
        document.getElementById('productName').textContent = `Name: ${product.name}`;
        document.getElementById('productCategory').textContent = `Category: ${product.category}`;
        document.getElementById('productQuantity').textContent = `Stock Level: ${product.quantity}`;
        document.getElementById('productPrice').textContent = `Price: $${product.price}`;
        document.getElementById('productSupplier').textContent = `Supplier: ${product.supplier}`;
        document.getElementById('productSales').textContent = `Total Sold: ${product.sales}`;
        document.getElementById('productOrders').textContent = `Pending Orders: ${product.orders}`;
        productResult.classList.remove('hidden');

        if(product.quantity < 10) {
            document.getElementById('productQuantity').style.color = 'red';
        } else {
            document.getElementById('productQuantity').style.color = 'green';
        }
    })
    .catch(err => alert(err.message));
});
