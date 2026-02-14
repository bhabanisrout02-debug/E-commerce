
const smartphones = [
    {
        name: "Galaxy S22 (4GB | 64 GB)",
        currentPrice: "₹32999",
        oldPrice: "₹42999",
        savings: "₹32999",
        discount: "54% OFF",
        image: "./img/s22ultra.png"
    },
    {
        name: "Galaxy M13 (4GB | 64 GB)",
        currentPrice: "₹10499",
        oldPrice: "₹14999",
        savings: "₹4500",
        discount: "54% OFF",
        image: "./img/galaxym13.png"
    },
    {
        name: "Galaxy M33 (4GB | 64 GB)",
        currentPrice: "₹16999",
        oldPrice: "₹24999",
        savings: "₹8000",
        discount: "56% OFF",
        image: "./img/galaxym34.png"
    },
    {
        name: "Galaxy M53 (4GB | 64 GB)",
        currentPrice: "₹31999",
        oldPrice: "₹40999",
        savings: "₹9000",
        discount: "64% OFF",
        image: "./img/galaxm54.png"
    },
    {
        name: "Galaxy S22 (4GB | 64 GB)",
        currentPrice: "₹67999",
        oldPrice: "₹85999",
        savings: "₹18000",
        discount: "66% OFF",
        image: "./img/s22ultra.png"
    }
];

// Daily Essentials Data
const essentials = [
    {
        name: "Daily Essentials",
        offer: "UP to 50% OFF",
        image: "./img/daily use.png"
    },
    {
        name: "Vegetables",
        offer: "UP to 50% OFF",
        image: "./img/vegetable.png"
    },
    {
        name: "Fruits",
        offer: "UP to 50% OFF",
        image: "./img/fruites.png"
    },
    {
        name: "Strawberry",
        offer: "UP to 50% OFF",
        image: "./img/strowberry.png"
    },
    {
        name: "Mango",
        offer: "UP to 50% OFF",
        image: "./img/mango.png"
    },
    {
        name: "Cherry",
        offer: "UP to 50% OFF",
        image: "./img/chery.png"
    }
];

// Function to create product card
function createProductCard(product) {
    return `
                <div class="col-md-2 col-sm-4 col-6">
                    <div class="product-card">
                        <span class="discount-badge">${product.discount}</span>
                        <img src="${product.image}" alt="${product.name}" class="product-img w-100">
                        <p class="product-name">${product.name}</p>
                        <div class="product-price">
                            <span class="current-price">${product.currentPrice}</span>
                            <span class="old-price">${product.oldPrice}</span>
                        </div>
                        <p class="savings">Save - ${product.savings}</p>
                    </div>
                </div>
            `;
}

// Function to create category card
function createCategoryCard(category) {
    return `
                <div class="col-md-2 col-sm-4 col-6">
                    <div class="category-card">
                        <img src="${category.image}" alt="${category.name}" class="category-img w-100">
                        <p class="category-name">${category.name}</p>
                        <p class="category-offer">${category.offer}</p>
                    </div>
                </div>
            `;
}

// Render smartphones using map function
const smartphonesRow1 = smartphones.map(phone => createProductCard(phone)).join('');
const smartphonesRow2 = smartphones.map(phone => createProductCard(phone)).join('');

document.getElementById('smartphones-row1').innerHTML = smartphonesRow1;
document.getElementById('smartphones-row2').innerHTML = smartphonesRow2;

// Render essentials using map function
const essentialsRow1 = essentials.map(item => createCategoryCard(item)).join('');
const essentialsRow2 = essentials.map(item => createCategoryCard(item)).join('');
const essentialsRow3 = essentials.map(item => createCategoryCard(item)).join('');

document.getElementById('essentials-row1').innerHTML = essentialsRow1;
document.getElementById('essentials-row2').innerHTML = essentialsRow2;
document.getElementById('essentials-row3').innerHTML = essentialsRow3;
