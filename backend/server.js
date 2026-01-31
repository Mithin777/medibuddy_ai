// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const geminiRoute = require("./routes/gemini");
// const doctorRouter = require("./routes/doctorRouter");
// const profileRoute = require("./routes/profile");
// const askRouter = require("./routes/askRouter");
// const chatsRouter = require("./routes/chatsRouter");




// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());
// // Mount legacy gemini routes under a non-conflicting prefix
// app.use("/api/gemini", geminiRoute);
// app.use("/api/auth", profileRoute);
// app.use("/api/ask", askRouter);
// app.use("/api/chats", chatsRouter);

// app.use("/api/doctors", doctorRouter);


// // Routes
// app.use("/api/auth", require("./routes/authRoutes"));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profile");
const askRouter = require("./routes/askRouter");
const chatsRouter = require("./routes/chatsRouter");
const doctorRouter = require("./routes/doctorRouter");

connectDB();

const app = express();

/* ---------------- MIDDLEWARE ---------------- */
app.use(cors());
app.use(express.json());

/* ---------------- ROUTES ---------------- */
app.use("/api/auth", authRoutes);       // login / register
app.use("/api/profile", profileRoutes); // user profile (separate)
app.use("/api/ask", askRouter);          // Gemini Q/A
app.use("/api/chats", chatsRouter);      // chat history + summary
app.use("/api/doctors", doctorRouter);   // doctors list

/* ---------------- HEALTH CHECK ---------------- */
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server running fine" });
});

/* ---------------- GLOBAL ERROR HANDLER ---------------- */
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({
    error: "Internal Server Error"
  });
});

/* ---------------- START SERVER ---------------- */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
