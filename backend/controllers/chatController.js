exports.chat = async (req, res) => {
  const { message } = req.body;

  let reply = "I am your library assistant 📚";

  if (message.includes("book")) {
    reply = "You can search books in dashboard.";
  }

  res.json({ reply });
};