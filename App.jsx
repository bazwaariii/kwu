import React, { useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Home from "./components/Home";
import Explore from "./components/Explore";
import ProductPage from "./components/ProductPage";
import CartPage from "./components/CartPage";
import SellerOnboard from "./components/SellerOnboard";
import MentorPage from "./components/MentorPage";
import Footer from "./components/Footer";

// Mock products (akan datang dari API di aplikasi nyata)
export const products = [
  {
    id: 1,
    name: "Kue Nastar Rumahan",
    price: 25000,
    seller: "Dapur Bu Sari",
    location: "Surabaya",
    category: "Makanan",
    img: "https://images.unsplash.com/photo-1546549036-4f7bf1f8b1d2?w=800&q=60",
    stock: 20,
  },
  {
    id: 2,
    name: "Sambal Terasi Pedas",
    price: 18000,
    seller: "Sambal Makmur",
    location: "Gresik",
    category: "Makanan",
    img: "https://images.unsplash.com/photo-1617191516877-8d3f0f2e3f7b?w=800&q=60",
    stock: 50,
  },
  {
    id: 3,
    name: "Kerajinan Anyaman Rotan",
    price: 120000,
    seller: "AnyamKreatif",
    location: "Lampung",
    category: "Kerajinan",
    img: "https://images.unsplash.com/photo-1520975910482-0bf4b1bde5d6?w=800&q=60",
    stock: 8,
  },
  {
    id: 4,
    name: "Minyak Goreng Organik (500ml)",
    price: 35000,
    seller: "PertanianHijau",
    location: "Jember",
    category: "Minyak",
    img: "https://images.unsplash.com/photo-1587393585901-3f0a1b2c9d3c?w=800&q=60",
    stock: 100,
  },
];

function App() {
  const [route, setRoute] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ distance: "all", category: "all" });

  // Derived lists
  const filteredProducts = products.filter((p) => {
    if (filters.category !== "all" && p.category !== filters.category) return false;
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  function openProduct(p) {
    setSelectedProduct(p);
    setRoute("product");
  }

  function addToCart(p, qty = 1) {
    setCart((c) => {
      const exists = c.find((it) => it.id === p.id);
      if (exists) return c.map((it) => (it.id === p.id ? { ...it, qty: it.qty + qty } : it));
      return [...c, { ...p, qty }];
    });
    alert(`${p.name} ditambahkan ke keranjang`);
  }

  function removeFromCart(id) {
    setCart((c) => c.filter((it) => it.id !== id));
  }

  function checkout() {
    if (cart.length === 0) return alert("Keranjang kosong — tambahkan produk dulu.");
    // Mock checkout
    setCart([]);
    setRoute("home");
    alert("Terima kasih! Pesananmu telah berhasil (demo). Kami akan hubungi penjual.");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav 
        route={route} 
        setRoute={setRoute} 
        query={query} 
        setQuery={setQuery} 
        cart={cart} 
      />
      
      {route === "home" && (
        <>
          <Hero setRoute={setRoute} />
          <Home 
            products={products} 
            openProduct={openProduct} 
            addToCart={addToCart} 
          />
        </>
      )}
      
      {route === "explore" && (
        <Explore 
          products={filteredProducts} 
          openProduct={openProduct} 
          addToCart={addToCart} 
          filters={filters} 
          setFilters={setFilters} 
        />
      )}
      
      {route === "product" && (
        <ProductPage 
          selectedProduct={selectedProduct} 
          addToCart={addToCart} 
        />
      )}
      
      {route === "cart" && (
        <CartPage 
          cart={cart} 
          removeFromCart={removeFromCart} 
          setRoute={setRoute} 
          checkout={checkout} 
        />
      )}
      
      {route === "seller" && (
        <SellerOnboard 
          setRoute={setRoute} 
        />
      )}
      
      {route === "mentor" && <MentorPage />}
      
      <Footer />
    </div>
  );
}

export default App;