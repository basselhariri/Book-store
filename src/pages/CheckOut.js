import React from "react";
import { useParams } from "react-router-dom";
import Books from "../data/Books";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


export default function Checkout() {
  const { id } = useParams();
  const book = Books.find(b => b.id === parseInt(id));
  
  if (!book) return <h2>Book Not Found</h2>;

  const handlePayment = () => {
    alert(`Thank you for purchasing "${book.title}" for $${book.price}!`);
  };
  return (
    <div>
        <Navbar/>
    <div className="checkout">
      <h1>Checkout</h1>
      <p>You are buying: <strong>{book.title}</strong></p>
      <h2>Total: ${book.price}</h2>

      <button className="pay-btn" onClick={handlePayment}>Proceed to Payment</button>
    </div>
    <Footer/>
    </div>
  );
}
