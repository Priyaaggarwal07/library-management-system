require("dotenv").config();   // 🔥 सबसे ऊपर

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// 🔥 middlewares
app.use(cors());
app.use(express.json());

// 🔥 MongoDB connect (ENV से)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("DB Error ❌", err));

// 🔥 Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/issues", require("./routes/issueRoutes"));
app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api/recommend", require("./routes/recommendRoutes"));

// 🔥 Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT} 🚀`);
});