import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';

// --- LOGIN PAGE ---
const LoginPage = () => {
  const [passVisible, setPassVisible] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setTimeout(() => navigate('/'), 1000);
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Welcome back 👋</h2>
        <p className="subtitle">Login to buy, sell, and manage your ads.</p>
        <form onSubmit={handleLogin}>
          <div className="form-group"><label>Email address</label><input type="email" placeholder="you@example.com" required className="form-input" /></div>
          <div className="form-group">
            <label>Password</label>
            <div className="password-wrap">
              <input type={passVisible ? "text" : "password"} placeholder="Enter password" required className="form-input" />
              <button type="button" className="toggle-pass" onClick={() => setPassVisible(!passVisible)}>{passVisible ? '🙈' : '👁'}</button>
            </div>
          </div>
          <button type="submit" className="login-btn">{isLoggingIn ? 'Logging in...' : 'Login'}</button>
        </form>
      </div>
    </div>
  );
};

// --- HOME PAGE ---
const HomePage = ({ products, setSelectedProduct }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [sortOrder, setSortOrder] = useState("default");

  const categories = ["Mobiles", "Cars", "Electronics", "Furniture", "Books", "Bikes"];

  // Filter & Sort Logic
  const filteredProducts = products
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = !activeCategory || p.category === activeCategory;
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      if (sortOrder === "low") return a.priceValue - b.priceValue;
      if (sortOrder === "high") return b.priceValue - a.priceValue;
      return 0;
    });

  return (
    <>
      <section className="searchSection">
        <input type="text" placeholder="Search for anything (e.g. iPhone, Delhi)..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <select className="sort-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="default">Sort: Newest</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </section>

      <section className="categories">
        {categories.map(cat => (
          <div key={cat} className={`cat ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}>
            {cat}
          </div>
        ))}
      </section>

      <section className="products">
        {filteredProducts.map(p => (
          <div key={p.id} className="card" onClick={() => setSelectedProduct(p)}>
            <div className="imgBox"><img src={p.img} alt={p.name} /></div>
            <h3>{p.name}</h3>
            <p className="price">{p.price}</p>
            <span className="location">{p.location}</span>
          </div>
        ))}
        {filteredProducts.length === 0 && <p style={{ textAlign: 'center', gridColumn: '1/-1', color: 'gray', padding: '50px' }}>No items found matching your search.</p>}
      </section>
    </>
  );
};

// --- MAIN APP ---
export default function App() {
  const location = useLocation();
  const [isSellOpen, setIsSellOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState("");

  const [products, setProducts] = useState([
    { id: 1, name: "iPhone 12", price: "₹45,000", priceValue: 45000, location: "Chennai", img: "/i.png", category: "Mobiles" },
    { id: 2, name: "Honda City", price: "₹15,50,000", priceValue: 1550000, location: "Bangalore", img: "/honda.jpeg", category: "Cars" },
    { id: 3, name: "Gaming Laptop", price: "₹72,000", priceValue: 72000, location: "Delhi", img: "/game.jpg", category: "Electronics" },
    { id: 4, name: "Study Table", price: "₹3,000", priceValue: 3000, location: "Vellore", img: "/table.jpeg", category: "Furniture" },
    { id: 5, name: "Classic 350", price: "₹1,85,000", priceValue: 185000, location: "Pune", img: "/bike.jpeg", category: "Bikes" },
    { id: 6, name: "MacBook Air", price: "₹85,000", priceValue: 85000, location: "Mumbai", img: "/mac.jpeg", category: "Electronics" },
    { id: 7, name: "Sofa Set", price: "₹25,000", priceValue: 25000, location: "Kolkata", img: "/sofa.jpeg", category: "Furniture" },
    { id: 8, name: "Harry Potter Set", price: "₹2,500", priceValue: 2500, location: "Delhi", img: "/books.jpeg", category: "Books" },
    { id: 9, name: "Canon DSLR", price: "₹42,000", priceValue: 42000, location: "Chennai", img: "/camera.jpeg", category: "Electronics" },
    { id: 10, name: "Fortuner", price: "₹35,00,000", priceValue: 3500000, location: "Gurgaon", img: "/fortuner.jpeg", category: "Cars" },
    { id: 11, name: "Kindle Paperwhite", price: "₹9,000", priceValue: 9000, location: "Hyderabad", img: "/kindle.jpeg", category: "Electronics" },
    { id: 12, name: "Dining Table", price: "₹18,000", priceValue: 18000, location: "Bangalore", img: "/dining.jpeg", category: "Furniture" }
  ]);

  const handlePostAd = (e) => {
    e.preventDefault();
    const name = e.target.sellName.value;
    const priceNum = Number(e.target.sellPrice.value);
    const newAd = {
      id: Date.now(),
      name,
      price: `₹${priceNum.toLocaleString('en-IN')}`,
      priceValue: priceNum,
      location: e.target.sellLocation.value,
      img: "/i.png",
      category: "Electronics"
    };
    setProducts([newAd, ...products]);
    setIsSellOpen(false);
    setToast(`"${name}" listed successfully!`);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div className="App">
      <header className="header">
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}><div className="logo">X-<span>Change</span></div></Link>
        <nav className="nav">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/" className={location.pathname === '/categories' ? 'active' : ''}>Categories</Link>
          <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>My Ads</Link>
          <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>Login</Link>
        </nav>
        <button className="sellBtn" onClick={() => setIsSellOpen(true)}>+ Sell</button>
      </header>

      <Routes>
        <Route path="/" element={<HomePage products={products} setSelectedProduct={setSelectedProduct} />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>

      <footer className="footer"><p>© 2026 X-Change. All Rights Reserved.</p></footer>

      {/* Detail Modal */}
      {selectedProduct && (
        <div className="modal-overlay" style={{ display: 'flex' }} onClick={() => setSelectedProduct(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>✕</button>
            <img src={selectedProduct.img} className="modal-img" alt={selectedProduct.name} />
            <h2 className="modal-price" style={{ color: 'green' }}>{selectedProduct.price}</h2>
            <h3>{selectedProduct.name}</h3>
            <p className="modal-loc">📍 {selectedProduct.location}</p>
            <button className="contactBtn" onClick={() => alert("Connecting to seller...")}>Contact Seller</button>
          </div>
        </div>
      )}

      {/* Sell Modal */}
      {isSellOpen && (
        <div className="modal-overlay" style={{ display: 'flex' }} onClick={() => setIsSellOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsSellOpen(false)}>✕</button>
            <h2 style={{ marginBottom: '16px' }}>Post Your Ad</h2>
            <form onSubmit={handlePostAd}>
              <input type="text" name="sellName" placeholder="Product name" required className="form-input" />
              <input type="number" name="sellPrice" placeholder="Price (₹)" required className="form-input" />
              <input type="text" name="sellLocation" placeholder="City" required className="form-input" />
              <button type="submit" className="submitBtn">Post Ad</button>
            </form>
          </div>
        </div>
      )}

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </div>
  );
}