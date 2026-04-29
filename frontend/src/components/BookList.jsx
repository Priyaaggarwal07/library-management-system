import { useEffect, useState } from "react";
import axios from "axios";

function BookList() {

  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(response => {
        setBooks(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <h2>Books List</h2>

      {books.length === 0 && <p>No books found</p>}

      {books.map(book => (
        <div key={book._id}>
          📘 {book.title} | {book.author} | Qty: {book.quantity}
        </div>
      ))}
    </div>
  );
}

export default BookList;
