// =========================================
// ADMIN DASHBOARD - COMPLETE JAVASCRIPT
// =========================================

// Initialize data from localStorage or use defaults
let products = JSON.parse(localStorage.getItem('admin_products')) || [];
let customers = JSON.parse(localStorage.getItem('admin_customers')) || [];
let analyticsData = {
    sales: [],
    orders: [],
    conversion: 0,
    topProduct: null
};

// DOM Elements - Products Page
const productForm = document.getElementById('add-product-form');
const productTableBody = document.getElementById('product-table-body');
const totalProductsEl = document.getElementById('total-products');
const totalValueEl = document.getElementById('total-value');

// DOM Elements - Customers Page
const customerTableBody = document.getElementById('customer-table-body');
const totalCustomersEl = document.getElementById('total-customers');
const activeOrdersEl = document.getElementById('active-orders');
const totalRevenueEl = document.getElementById('total-revenue');
const avgOrderEl = document.getElementById('avg-order');
const customerSearch = document.getElementById('customer-search');
const customerFilter = document.getElementById('customer-filter');

// DOM Elements - Analytics Page
const salesTotalEl = document.getElementById('sales-total');
const ordersTotalEl = document.getElementById('orders-total');
const conversionRateEl = document.getElementById('conversion-rate');
const topProductEl = document.getElementById('top-product');
const topProductsBody = document.getElementById('top-products-body');
const dateRange = document.getElementById('date-range');

// Chart instances
let salesChart = null;
let categoryChart = null;

// =========================================
// INITIALIZATION
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // Check which page we're on
    if (window.location.pathname.includes('admin.html') || window.location.pathname.includes('index.html')) {
        renderProductTable();
        updateProductStats();
    }
    
    if (window.location.pathname.includes('customers.html')) {
        renderCustomerTable();
        updateCustomerStats();
    }
    
    if (window.location.pathname.includes('analytics.html')) {
        loadAnalytics();
    }
});

// =========================================
// PRODUCT MANAGEMENT
// =========================================

// Add Product
productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newProduct = {
        id: Date.now(),
        name: document.getElementById('p-name').value,
        price: parseFloat(document.getElementById('p-price').value),
        category: document.getElementById('p-category').value,
        image: document.getElementById('p-image').value,
        description: document.getElementById('p-desc').value,
        sizes: document.getElementById('p-sizes').value.split(',').map(s => s.trim())
    };

    products.push(newProduct);
    saveToStorage();
    renderProductTable();
    updateProductStats();
    productForm.reset();
    alert('Product added successfully!');
});

// Render Product Table
function renderProductTable() {
    productTableBody.innerHTML = '';
    
    if (products.length === 0) {
        productTableBody.innerHTML = '<tr><td colspan="6" class="text-center">No products found. Add one above.</td></tr>';
        return;
    }

    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${product.id}</td>
            <td><img src="${product.image}" class="table-img" alt="img"></td>
            <td>${product.name}</td>
            <td><span class="badge">${product.category}</span></td>
            <td>$${product.price}</td>
            <td>
                <button class="action-btn btn-edit" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn btn-delete" onclick="deleteProduct(${product.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        productTableBody.appendChild(row);
    });
}

// Update Product Stats
function updateProductStats() {
    totalProductsEl.textContent = products.length;
    const totalValue = products.reduce((sum, product) => sum + product.price, 0);
    totalValueEl.textContent = '$' + totalValue.toFixed(2);
}

// Save to LocalStorage
function saveToStorage() {
    localStorage.setItem('admin_products', JSON.stringify(products));
    localStorage.setItem('admin_customers', JSON.stringify(customers));
}

// Delete Product
function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(product => product.id !== id);
        saveToStorage();
        renderProductTable();
        updateProductStats();
    }
}

// Edit Product
function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        document.getElementById('p-name').value = product.name;
        document.getElementById('p-price').value = product.price;
        document.getElementById('p-category').value = product.category;
        document.getElementById('p-image').value = product.image;
        document.getElementById('p-desc').value = product.description;
        document.getElementById('p-sizes').value = product.sizes.join(', ');
        
        products = products.filter(p => p.id !== id);
        saveToStorage();
        renderProductTable();
        updateProductStats();
        alert('Product loaded for editing. Update and click "Save Product" to update.');
    }
}

// =========================================
// CUSTOMER MANAGEMENT
// =========================================

// Render Customer Table
function renderCustomerTable() {
    customerTableBody.innerHTML = '';
    
    if (customers.length === 0) {
        customerTableBody.innerHTML = '<tr><td colspan="7" class="text-center">No customers found. Add one above.</td></tr>';
        return;
    }

    customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.orders}</td>
            <td>$${customer.totalSpent.toFixed(2)}</td>
            <td><span class="status-badge ${customer.status}">${customer.status}</span></td>
            <td>
                <button class="action-btn btn-delete" onclick="deleteCustomer(${customer.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        customerTableBody.appendChild(row);
    });
}

// Update Customer Stats
function updateCustomerStats() {
    totalCustomersEl.textContent = customers.length;
    activeOrdersEl.textContent = customers.filter(c => c.status === 'active').length;
    totalRevenueEl.textContent = '$' + customers.reduce((sum, c) => sum + c.totalSpent, 0).toFixed(2);
    const avgOrder = customers.length > 0 ? (customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.length).toFixed(2) : 0;
    avgOrderEl.textContent = '$' + avgOrder;
}

// Delete Customer
function deleteCustomer(id) {
    if (confirm('Are you sure you want to delete this customer?')) {
        customers = customers.filter(customer => customer.id !== id);
        saveToStorage();
        renderCustomerTable();
        updateCustomerStats();
    }
}

// Search Customers
customerSearch.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = customers.filter(customer => 
        customer.name.toLowerCase().includes(searchTerm) || 
        customer.email.toLowerCase().includes(searchTerm)
    );
    renderCustomerTable(filtered);
});

// Filter Customers
customerFilter.addEventListener('change', (e) => {
    const filterValue = e.target.value;
    let filtered = customers;
    
    if (filterValue === 'active') {
        filtered = customers.filter(c => c.status === 'active');
    } else if (filterValue === 'inactive') {
        filtered = customers.filter(c => c.status === 'inactive');
    } else if (filterValue === 'vip') {
        filtered = customers.filter(c => c.status === 'vip');
    }
    
    renderCustomerTable(filtered);
});

// =========================================
// ANALYTICS & CHARTS
// =========================================

// Load Analytics Data
function loadAnalytics() {
    // Generate sample data for demo
    const days = parseInt(dateRange.value);
    const sales = [];
    const orders = [];
    
    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        sales.push({
            date: date.toLocaleDateString(),
            value: Math.floor(Math.random() * 5000) + 1000
        });
        orders.push({
            date: date.toLocaleDateString(),
            value: Math.floor(Math.random() * 50) + 10
        });
    }
    
    analyticsData.sales = sales;
    analyticsData.orders = orders;
    analyticsData.conversion = (Math.random() * 5 + 2).toFixed(1);
    analyticsData.topProduct = products.length > 0 ? products[0].name : 'No Products';
    
    // Update Stats
    const totalSales = sales.reduce((sum, s) => sum + s.value, 0);
    const totalOrders = orders.reduce((sum, o) => sum + o.value, 0);
    
    salesTotalEl.textContent = '$' + totalSales.toLocaleString();
    ordersTotalEl.textContent = totalOrders;
    conversionRateEl.textContent = analyticsData.conversion + '%';
    topProductEl.textContent = analyticsData.topProduct;
    
    // Render Charts
    renderSalesChart(sales);
    renderCategoryChart();
    renderTopProducts();
}

// Render Sales Chart
function renderSalesChart(data) {
    const ctx = document.getElementById('salesChart');
    
    if (salesChart) {
        salesChart.destroy();
    }
    
    salesChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(d => d.date),
            datasets: [{
                label: 'Sales ($)',
                data: data.map(d => d.value),
                borderColor: '#D2B48C',
                backgroundColor: 'rgba(210, 180, 140, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Render Category Chart
function renderCategoryChart() {
    const ctx = document.getElementById('categoryChart');
    
    if (categoryChart) {
        categoryChart.destroy();
    }
    
    const categories = {};
    products.forEach(product => {
        categories[product.category] = (categories[product.category] || 0) + 1;
    });
    
    categoryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(categories),
            datasets: [{
                data: Object.values(categories),
                backgroundColor: ['#D2B48C', '#3498db', '#e74c3c', '#27ae60', '#9b59b6']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Render Top Products Table
function renderTopProducts() {
    topProductsBody.innerHTML = '';
    
    const sortedProducts = [...products].sort((a, b) => b.price - a.price).slice(0, 5);
    
    sortedProducts.forEach((product, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${index + 1}</td>
            <td>${product.name}</td>
            <td><span class="badge">${product.category}</span></td>
            <td>${Math.floor(Math.random() * 100) + 10}</td>
            <td>$${(product.price * (Math.floor(Math.random() * 100) + 10)).toFixed(2)}</td>
        `;
        topProductsBody.appendChild(row);
    });
}

// Refresh Analytics
function refreshAnalytics() {
    loadAnalytics();
}

// =========================================
// UTILITY FUNCTIONS
// =========================================

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('admin_products');
        localStorage.removeItem('admin_customers');
        window.location.href = 'index.html';
    }
}

// Add CSS for status badges dynamically
const style = document.createElement('style');
style.textContent = `
    .badge {
        background-color: #D2B48C;
        color: white;
        padding: 0.3rem 0.6rem;
        border-radius: 4px;
        font-size: 0.8rem;
        font-weight: 600;
    }
    
    .status-badge {
        padding: 0.3rem 0.6rem;
        border-radius: 4px;
        font-size: 0.8rem;
        font-weight: 600;
    }
    
    .status-badge.active {
        background-color: #27ae60;
        color: white;
    }
    
    .status-badge.inactive {
        background-color: #95a5a6;
        color: white;
    }
    
    .status-badge.vip {
        background-color: #f39c12;
        color: white;
    }
    
    .text-center {
        text-align: center;
        color: #777;
        padding: 2rem;
    }
    
    .table-img {
        width: 50px;
        height: 50px;
        object-fit: cover;
        border-radius: 4px;
    }
    
    .action-btn {
        padding: 0.4rem 0.8rem;
        border-radius: 4px;
        border: none;
        cursor: pointer;
        font-size: 0.85rem;
        margin-right: 5px;
        transition: 0.3s;
    }
    
    .btn-edit {
        background-color: #3498db;
        color: white;
    }
    
    .btn-edit:hover {
        background-color: #2980b9;
    }
    
    .btn-delete {
        background-color: #e74c3c;
        color: white;
    }
    
    .btn-delete:hover {
        background-color: #c0392b;
    }
`;
document.head.appendChild(style);