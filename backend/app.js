const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const { connectDB } = require("./config/db");
const { errorHandler } = require("./middlewares/errorHandler");
const cookieParser = require("cookie-parser");
const passport = require("passport");
const router = require("./routes");
require("./config/Passport");
require("dotenv").config();

const app = express();
const server = http.createServer(app);

connectDB();

app.use(
  cors({
    origin: true,                // reflect request origin (NOT "*")
    credentials: true,           // allow cookies / credentials
    methods: "GET,POST,PUT,DELETE,PATCH,OPTIONS",
    allowedHeaders: "Content-Type,Authorization",
  })
);



app.use(express.json());
app.use(morgan("dev"));
app.use(errorHandler);
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());

// Serve uploaded screenshots statically
app.use("/uploads", express.static("uploads"));

app.use(router);

app.get("/", (req, res) => {
  res.send("Welcome to the Classtro API");
});

app.get("/test-error", (req, res, next) => {
  const error = new Error("This is a test error!");
  error.status = 400;
  next(error);
});

module.exports = { server };
