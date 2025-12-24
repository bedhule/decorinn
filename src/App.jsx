import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./Components/Public/Navbar";
import Footer from "./Components/Public/Footer";

import Home from "./Pages/Home";
import Category from "./Pages/Category";
import Cart from "./Pages/Cart";
import UserLanding from "./Pages/UserLanding";
import AdminLanding from "./Pages/AdminLanding";

const App = () => {
  const [products, setProducts] = useState([
    { id: 1, name: "Plant A", category: "Plant", price: 45 },
    { id: 2, name: "Plant B", category: "Plant", price: 55 }
  ]);

  const [cart, setCart] = useState([]);

  function addProduct(product) {
    setProducts(prev => [...prev, { ...product, id: Date.now() }]);
  }

  function deleteProduct(id) {
    setProducts(prev => prev.filter(p => p.id !== id));
  }

  function addToCart(product) {
    setCart(prev => {
      const exist = prev.find(p => p.id === product.id);
      if (exist) {
        return prev.map(p =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  cart={cart}
                  onBuy={addToCart}
                  onRemove={removeFromCart}
                />
              }
            />

            <Route
              path="/category"
              element={
                <Category
                  cart={cart}
                  onBuy={addToCart}
                  onRemove={removeFromCart}
                />
              }
            />

            <Route
              path="/user"
              element={
                <UserLanding
                  products={products}
                  cart={cart}
                  onBuy={addToCart}
                  onRemove={removeFromCart}
                />
              }
            />

            <Route
              path="/cart"
              element={<Cart cart={cart} onRemove={removeFromCart} />}
            />

            <Route
              path="/admin"
              element={
                <AdminLanding
                  products={products}
                  onAdd={addProduct}
                  onDelete={deleteProduct}
                />
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
