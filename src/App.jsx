import React from "react";
import { Routes, Route } from "react-router";
import styles from "./App.module.css";
//PAGES
import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import Product from "./pages/Product/Product";
import Categories from "./pages/Categories/Categories";
//COMPONENTS
import Navigation from "./components/Navigation/Navigation";

const App = () => {
  return (
    <div className={styles.container}>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/categories/:category" element={<Categories />} />
      </Routes>
    </div>
  );
};

export default App;
