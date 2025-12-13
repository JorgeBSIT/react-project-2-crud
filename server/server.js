import express from 'express';
import mysql2 from 'mysql2';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors());

const db = mysql2.createConnection({
    host: "localhost",
    user:  "root",
    password: "",
    database: "crud"
});

db.connect((err) => {
    if(err) {
        console.error("Database connection error:", err.message);
        return;
    }
    console.log("Connected to MySQL database");
});

app.get("/", (req, res) => {
    const sql = "SELECT * FROM student";
    db.query(sql, (err, result) => {
        if(err) {
            return res.status(500).json({error: "Error in the server."});
        }
        return res.json(result);
    })
});

app.post("/create", (req, res) => {
    const sql = "INSERT INTO student (name, course, email, phone) VALUES (?, ?, ?, ?)";
    const values = [req.body.name, req.body.course, req.body.email, req.body.phone];
    db.query(sql, values, (err, result) => {
        if(err) {
            return res.status(500).json({ error: "Error in the server." });
        }
        return res.json({ message: "Student added successfully" });
    });
});

app.listen(8081, () => {
    console.log("Server is running on port 8081");
});