/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const [books, setBooks] = useState([]);
  const [issued, setIssued] = useState([]);
  const [allIssued, setAllIssued] = useState([]);

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    quantity: ""
  });

  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  // 🔥 FETCH
  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/api/books");
    setBooks(res.data);
  };

  const fetchIssued = async () => {
    const res = await axios.get(`http://localhost:5000/api/issues/${userId}`);
    setIssued(res.data);
  };

  const fetchAllIssued = async () => {
    const res = await axios.get("http://localhost:5000/api/issues");
    setAllIssued(res.data);
  };

  useEffect(() => {
    fetchBooks();
    if (role === "student") fetchIssued();
    if (role === "admin") fetchAllIssued();
  }, []);

  // 🔥 ADD
  const addBook = async () => {
    await axios.post("http://localhost:5000/api/books", {
      ...form,
      quantity: Number(form.quantity)
    });
    fetchBooks();
  };

  // 🔥 DELETE
  const deleteBook = async (id) => {
    await axios.delete(`http://localhost:5000/api/books/${id}`);
    fetchBooks();
  };

  // 🔥 ISSUE
  const issueBook = async (bookId) => {
    await axios.post("http://localhost:5000/api/issues", {
      userId,
      bookId
    });

    fetchBooks();
    fetchIssued();
    fetchAllIssued();
  };

  // 🔥 RETURN
  const returnBook = async (id) => {
    await axios.delete(`http://localhost:5000/api/issues/${id}`);

    fetchBooks();
    fetchIssued();
    fetchAllIssued();
  };

  // 🔥 CHAT
  const sendMessage = async () => {
    const res = await axios.post("http://localhost:5000/api/chat", {
      message
    });
    setReply(res.data.reply);
  };

  return (
    <div className="dashboard">

      {/* BACKGROUND */}
      <div className="bg-layer">
        {Array.from({ length: 10 }).map((_, i) => (
          <div className="bg-card" key={i}></div>
        ))}
      </div>

      {/* LOGOUT */}
      <button
        className="logout-btn"
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </button>

      {/* ADMIN */}
      {role === "admin" && (
        <div className="add-book">
          <input placeholder="Title"
            onChange={(e)=>setForm({...form,title:e.target.value})}/>
          <input placeholder="Author"
            onChange={(e)=>setForm({...form,author:e.target.value})}/>
          <input placeholder="Category"
            onChange={(e)=>setForm({...form,category:e.target.value})}/>
          <input placeholder="Quantity"
            onChange={(e)=>setForm({...form,quantity:e.target.value})}/>
          <button onClick={addBook}>Add</button>
        </div>
      )}

      {/* BOOKS */}
      <div className="grid">
        {books.map(b => (
          <div className="card" key={b._id}>
            <h3>{b.title}</h3>
            <p>{b.author}</p>
            <p>{b.category}</p>
            <p>Qty: {b.quantity}</p>

            {role === "student" && (
              <button onClick={()=>issueBook(b._id)}>Issue</button>
            )}

            {role === "admin" && (
              <button onClick={()=>deleteBook(b._id)}>Delete</button>
            )}
          </div>
        ))}
      </div>

      {/* STUDENT */}
      {role === "student" && (
        <>
          <h2>My Books</h2>
          <div className="grid">
            {issued.map(i => (
              <div className="card" key={i._id}>
                <h3>{i.bookId?.title}</h3>
                <button onClick={()=>returnBook(i._id)}>Return</button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ADMIN RECORD */}
      {role === "admin" && (
        <>
          <h2>Issue Records</h2>
          <div className="grid">
            {allIssued.map(i => (
              <div className="card" key={i._id}>
                <p>{i.userId?.email}</p>
                <p>{i.bookId?.title}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 🔥 CHATBOT */}
      <div className="chatbot">
        <div
          className="chat-btn"
          onClick={() => setChatOpen(!chatOpen)}
        >
          💬
        </div>

        {chatOpen && (
          <div className="chat-window">
            <input
              placeholder="Ask..."
              onChange={(e)=>setMessage(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>
            <p>{reply}</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;