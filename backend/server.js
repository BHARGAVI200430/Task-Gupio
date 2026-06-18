const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "car-auth-project-mysql.cyzwqoy6wofd.us-east-1.rds.amazonaws.com",
  user: "admin",
  password: "Bhargavi12345",
  database: "emaildb"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to RDS MySQL database");
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running successfully on EC2 Docker");
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  const sql = "INSERT INTO subscribers (email) VALUES (?)";

  db.query(sql, [email], (err) => {
    if (err) {
      console.log("Error saving email:", err);
      return res.status(500).json({
        message: "Failed to login"
      });
    }

    res.json({
      message: "Login successful"
    });
  });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});