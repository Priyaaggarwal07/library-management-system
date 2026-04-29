import { useState } from "react";
import axios from "axios";

function AddBook({ refreshBooks }) {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleAddBook = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/books", {
        title,
        author,
        quantity
      });

      alert("Book Added Successfully ✅");

      // clear fields
      setTitle("");
      setAuthor("");
      setQuantity("");

      // refresh only if exists
      if (refreshBooks) {
        refreshBooks();
      }

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Add failed ❌");
    }
  };

  return (
    <form onSubmit={handleAddBook} className="add-book-form">

      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        required
      />

      <button type="submit">Add Book</button>

    </form>
  );
}

export default AddBook;
