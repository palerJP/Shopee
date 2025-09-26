import React, { useEffect, useState, useRef } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Pagination from "./components/Pagination";
import CartPage from "./components/CartPage";

const App = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [displayedSearchTerm, setDisplayedSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]); // no localStorage
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortOption, setSortOption] = useState('default');
  const [cart, setCart] = useState([]);
  const [soldCounts, setSoldCounts] = useState({});
  const [view, setView] = useState('product-list');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutMessage, setCheckoutMessage] = useState(null);
  const searchInputRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=100");
        const data = await res.json();
        const sold = {};
        data.products.forEach((p) => (sold[p.id] = 0));
        setProducts(data.products);
        setFilteredProducts(data.products);
        setSoldCounts(sold);
      } catch (err) {
        setError("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let newFiltered = products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(displayedSearchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const min = minPrice === '' ? 0 : parseFloat(minPrice);
      const max = maxPrice === '' ? Infinity : parseFloat(maxPrice);
      const matchesPrice = p.price >= min && p.price <= max;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sortOption === 'price_asc') newFiltered.sort((a, b) => a.price - b.price);
    else if (sortOption === 'price_desc') newFiltered.sort((a, b) => b.price - a.price);
    else if (sortOption === 'rating_desc') newFiltered.sort((a, b) => b.rating - a.rating);

    setFilteredProducts(newFiltered);
    setCurrentPage(1);
  }, [displayedSearchTerm, selectedCategory, minPrice, maxPrice, sortOption, products]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.length > 0) {
      const newSuggestions = products.filter(p => p.title.toLowerCase().includes(value.toLowerCase())).slice(0, 5);
      setSuggestions(newSuggestions.map(p => p.title));
    } else {
      setSuggestions(recentSearches);
    }
  };

  const handleSearchFocus = () => {
    if (searchTerm === '') setSuggestions(recentSearches);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setDisplayedSearchTerm(searchTerm);
    setSuggestions([]);
    searchInputRef.current.blur();

    if (searchTerm.trim() !== '') {
      setRecentSearches([
        searchTerm,
        ...recentSearches.filter((s) => s !== searchTerm)
      ].slice(0, 5));
    }
  };

  const handleSuggestionClick = (title) => {
    setSearchTerm(title);
    setDisplayedSearchTerm(title);
    setSuggestions([]);
    searchInputRef.current.blur();
  };

  const addToCart = (product) => {
    const exists = cart.find(i => i.id === product.id);
    if (exists) {
      setCart(cart.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(i => i.id !== id));

  const updateQuantity = (id, change) => {
    setCart(cart.map(i => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + change) } : i));
  };

  const handleCheckout = () => {
    if (cart.length > 0) {
      const updated = { ...soldCounts };
      cart.forEach(i => updated[i.id] = (updated[i.id] || 0) + i.quantity);
      setSoldCounts(updated);
      setCart([]);
      setCheckoutMessage("Checkout successful!");
      setTimeout(() => setCheckoutMessage(null), 3000);
      setView("product-list");
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setView("product-detail");
  };

  const handleBackToProducts = () => {
    setView("product-list");
    setSelectedProduct(null);
  };

  const handleGoHomeAndReset = () => {
    setView("product-list");
    setSelectedProduct(null);
    setSearchTerm('');
    setDisplayedSearchTerm('');
    setSuggestions([]);
    setSelectedCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setSortOption('default');
    setCurrentPage(1);
  };

  const handleViewCart = () => setView("cart-page");

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getUniqueCategories = () => {
    const categories = new Set(products.map(p => p.category));
    return ['all', ...Array.from(categories)];
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      <Header
        searchTerm={searchTerm}
        handleSearchChange={handleSearchChange}
        handleSearchSubmit={handleSearchSubmit}
        suggestions={suggestions}
        handleSuggestionClick={handleSuggestionClick}
        cartCount={cart.length}
        handleViewCart={handleViewCart}
        handleBackToProducts={handleBackToProducts}
        handleGoHomeAndReset={handleGoHomeAndReset}
        view={view}
        searchInputRef={searchInputRef}
        handleSearchFocus={handleSearchFocus}
        setSuggestions={setSuggestions}
      />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {checkoutMessage && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 p-4 bg-green-500 text-white rounded-md shadow-lg">
            {checkoutMessage}
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-neutral-900 border-neutral-300"></div>
          </div>
        )}

        {error && <div className="text-center text-red-600 text-lg">{error}</div>}

        {view === "product-list" && !loading && !error && (
          <>
            <Filters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              minPrice={minPrice}
              setMinPrice={setMinPrice}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              sortOption={sortOption}
              setSortOption={setSortOption}
              categories={getUniqueCategories()}
            />
            <ProductList
              products={currentProducts}
              onProductClick={handleProductClick}
              soldCounts={soldCounts}
              addToCart={addToCart}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}

        {view === "product-detail" && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            soldCount={soldCounts[selectedProduct.id]}
            addToCart={addToCart}
          />
        )}

        {view === "cart-page" && (
          <CartPage
            cart={cart}
            onClose={() => setView("product-list")}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onCheckout={handleCheckout}
          />
        )}
      </main>
    </div>
  );
};

export default App;
