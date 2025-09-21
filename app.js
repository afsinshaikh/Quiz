const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const bodyParser = require("body-parser");
const User = require("./models/user");
const Question = require("./models/question");

const app = express();
const PORT = 4000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Session setup
app.use(session({
  secret: "secret123",
  resave: false,
  saveUninitialized: true
}));

// Serve static files (CSS, images, JS)
app.use(express.static(__dirname + "/public"));

// Views
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/quizApp")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// ------------------ ROUTES ------------------

// Home page
app.get("/", (req, res) => res.render("index"));

// Register
app.get("/register", (req, res) => res.render("register"));
app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ username, email, password: hashed });
  res.redirect("/login");
});

// Login
app.get("/login", (req, res) => res.render("login"));
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && await bcrypt.compare(password, user.password)) {
    req.session.user = user;
    return res.redirect("/quiz");
  }
  res.send("Invalid credentials!");
});

// Quiz page
app.get("/quiz", async (req, res) => {
  if (!req.session.user) return res.redirect("/login");
  const questions = await Question.find();
  res.render("quiz", { questions });
});

// Submit quiz
app.post("/submit", async (req, res) => {
  if (!req.session.user) return res.redirect("/login");

  const answers = req.body;
  const questions = await Question.find();
  let score = 0;

  // Calculate score
  questions.forEach((q, i) => {
    if (answers[`q${i}`] === q.answer) score++;
  });

  // Save score to MongoDB
  await User.findByIdAndUpdate(req.session.user._id, {
    $push: { scores: { score, total: questions.length } }
  });

  res.render("result", { score, total: questions.length });
});

// Scores page
app.get("/scores", async (req, res) => {
  if (!req.session.user) return res.redirect("/login");
  const user = await User.findById(req.session.user._id);
  res.render("scores", { scores: user.scores });
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
