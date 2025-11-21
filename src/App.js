import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import BooksPage from "./pages/BooksPage";
import Checkout from "./pages/CheckOut";
import About from "./pages/About";
import Contact from "./pages/Contact";
import './App.css'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/checkout/:id" element={<Checkout />} />
         <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
         <Route path="/books" element={<BooksPage />} />
      </Routes>
    </Router>
  );
}

export default App;