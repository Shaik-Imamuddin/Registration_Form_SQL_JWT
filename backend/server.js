const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Yout SQL Password",
  database: "studentregdb"
});

db.connect((err) => {
  if (err) {
    console.error("MySQL Connection Error:", err);
    return;
  }
  console.log("MySQL Connected");
});

app.post("/api/register", async (req, res) => {
  const { username, email, phone, password } = req.body;

  if (!username || !email || !phone || !password) {
    return res.json({ success: false, message: "All fields are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
        INSERT INTO users (username, email, phone, password)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
      query,
      [username, email, phone, hashedPassword],
      (err, result) => {
        if (err) {
          return res.json({ success: false, message: err.message });
        }
        res.json({
          success: true,
          message: "User Registered Successfully!"
        });
      }
    );
  } catch (error) {
    res.json({ success: false, message: "Server Error" });
  }
});

app.listen(2000, () => {
  console.log("Server running on port 2000");
});