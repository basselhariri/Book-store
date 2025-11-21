import { useParams, Link } from "react-router-dom";
import Books from "../data/Books";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


export default function BookDetails() {
  const { id } = useParams();
  const book = Books.find(b => b.id === parseInt(id));

  if (!book) return <h2>Book Not Found</h2>;

  return (
    <div >
      <Navbar/>
      <div>
      <img src={book.image} alt={book.title} />

      <h1>{book.title}</h1>
      <h3>by {book.author}</h3>

      <p>{book.description}</p>

      <h2>${book.price}</h2>

      <Link to={`/checkout/${book.id}`}className="btn">
        Purchase
      </Link>
    </div>
    <Footer/>
    </div>
  );
}
