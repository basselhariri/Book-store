import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookCard from "../components/BookCard";
import Books from "../data/Books";

function BooksPage() {
  return (
    <div>
      <Navbar />
      <h1 className="page-title">Books</h1>
      <div className="book-grid">
        {Books.map(book => <BookCard key={book.id} book={book} />)}
      </div>
      <Footer />
    </div>
  );
}

export default BooksPage;
