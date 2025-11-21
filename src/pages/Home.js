import React from "react";
import Navbar from "../components/Navbar";

import Footer from "../components/Footer";
import BookCard from "../components/BookCard"; // your book component
import Books from "../data/Books";

function  Home(){
  return (
    <div>
        <Navbar/>
        <section className="featured-books">
        <h2>Featured Books</h2>
        <div className="book-grid">
          {Books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
     

      {/* Hero Section */}
      <section className="hero">
        <h1>Discober your next favorite book</h1>
         <p>Explore thousands of books at your fingertips</p>
         </section>
        
    

      <Footer />
    </div>
  );
};

export default Home;
