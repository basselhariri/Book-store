import React from "react";
import { Link } from "react-router-dom";
function BookCard({book}){
    return(
        <div className="book-card">
            <img src={book.image} alt={book.title} />
            <h3>{book.title}</h3>
      <p>by {book.author}</p>

      <strong>${book.price}</strong>

      <Link to={`/book/${book.id}`}>
        View Details
      </Link>
      
    </div>
    )
}
export default BookCard;