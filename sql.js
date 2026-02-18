const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",          // change if needed
    password: "mySql@123",          // put your password
    database: "chandan"     // your database name
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {                                                  
        console.log("MySQL Connected...");
    }
});

// 🔹 GET API - Fetch All Users
app.get("/users", (req, res) => {
    const sql = "SELECT * FROM users";

    db.query(sql, (err, result) => {
        if (err) {
            res.status(500).json({ error: "Database error" });
        } else {
            res.status(200).json({
                message: "Data fetched successfully",
                data: result
            });
        }
    });
});

// 🔹 Server Port
const PORT = 5000;
app.listen(PORT, () => {
    console.log(` ${PORT}`);
});
