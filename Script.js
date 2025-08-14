// ===== PRODUCT LISTING PAGE INTERACTIVITY =====

// ----------- SEARCH FUNCTIONALITY -----------
const searchInput = document.querySelector('#top-header');
const productCards = document.querySelectorAll('.product-cards');

searchInput?.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    productCards.forEach(card => {
        const title = card.querySelector('.product-titles').textContent.toLowerCase();
        card.style.display = title.includes(query) 
    });
});

// ----------- FILTERS (Brand, Features, Condition, Ratings) -----------
const filters = document.querySelectorAll('.filter-checkbox, .filter-radio, .rating-filter');

filters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
});

function applyFilters() {
    const activeFilters = Array.from(filters)
        .filter(f => f.checked)
        .map(f => f.value.toLowerCase());

    productCards.forEach(card => {
        const tags = card.dataset.tags.toLowerCase();
        const match = activeFilters.every(f => tags.includes(f));
        card.style.display = match || activeFilters.length === 0 ? 'block' : 'none';
    });
}

// ----------- PRICE RANGE FILTER -----------
const minPrice = document.querySelector('#min-price');
const maxPrice = document.querySelector('#max-price');
const applyPriceBtn = document.querySelector('#apply-price');

applyPriceBtn?.addEventListener('click', () => {
    const min = parseFloat(minPrice.value) || 0;
    const max = parseFloat(maxPrice.value) || Infinity;

    productCards.forEach(card => {
        const price = parseFloat(card.dataset.price);
        card.style.display = price >= min && price <= max ? 'block' : 'none';
    });
});

// ----------- FAVORITE (HEART) BUTTONS -----------
document.addEventListener('click', e => {
    if (e.target.classList.contains('favorite-btn')) {
        e.target.classList.toggle('active');
        e.target.innerHTML = e.target.classList.contains('active') ? '❤️' : '🤍';
    }
});

// ----------- PAGINATION -----------
const paginationBtns = document.querySelectorAll('.pagination-btn');
const productsPerPage = 5;

paginationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const page = parseInt(btn.dataset.page);
        showPage(page);
    });
});

function showPage(page) {
    productCards.forEach((card, index) => {
        const start = (page - 1) * productsPerPage;
        const end = start + productsPerPage;
        card.style.display = index >= start && index < end ? 'block' : 'none';
    });
}

// Show first page on load
showPage(1);

// ----------- CLEAR ALL FILTERS -----------
const clearFiltersBtn = document.querySelector('#clear-filters');
clearFiltersBtn?.addEventListener('click', () => {
    filters.forEach(f => f.checked = false);
    minPrice.value = '';
    maxPrice.value = '';
    searchInput.value = '';
    productCards.forEach(card => card.style.display = 'block');
});