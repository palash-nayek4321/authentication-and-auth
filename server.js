const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");


// const session = require("express-session");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const attachUser = require("./middleware/attachUser");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(cookieParser());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(attachUser);

// app.use(
//   session({
//     secret: process.env.SESSION_SECRET || "secretkey",
//     resave: false,
//     saveUninitialized: false,
//     cookie: {
//       httpOnly: true,
//       secure: false,
//       maxAge: 1000 * 60 * 60 * 24
//     }
//   })
// );

app.use("/", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
