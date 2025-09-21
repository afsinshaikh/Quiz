const mongoose = require("mongoose");
const Question = require("./models/question");

mongoose.connect("mongodb://127.0.0.1:27017/quizApp")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Syntax", "Colorful Style Sheets"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which HTML tag is used to include JavaScript?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    answer: "<script>"
  },
  {
    question: "Which of the following is a backend language?",
    options: ["HTML", "CSS", "Node.js", "Bootstrap"],
    answer: "Node.js"
  },
  {
    question: "Which method converts a JavaScript object to a JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "Object.toJSON()", "Stringify()"],
    answer: "JSON.stringify()"
  },
  {
    question: "What is the output of: console.log(typeof null)?",
    options: ["null", "object", "undefined", "number"],
    answer: "object"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["// for single line, /* */ for multi-line", "#", "<!-- -->", "**"],
    answer: "// for single line, /* */ for multi-line"
  },
  {
    question: "Which of the following is used to style HTML elements?",
    options: ["JavaScript", "CSS", "Python", "MongoDB"],
    answer: "CSS"
  },
  {
    question: "What is the correct syntax to declare a variable in JavaScript?",
    options: ["var x = 10;", "int x = 10;", "let x := 10;", "variable x = 10;"],
    answer: "var x = 10;"
  },
  {
    question: "Which company developed the JavaScript language?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape"
  }
];

Question.insertMany(questions)
  .then(() => { console.log("Questions added"); mongoose.disconnect(); })
  .catch(err => { console.log(err); mongoose.disconnect(); });
