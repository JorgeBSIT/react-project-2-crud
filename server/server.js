import express from 'express';
import mysql2 from 'mysql2';
import cors from 'cors';

const app = express();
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

app.listen(8081, () =>{
    console.log("Server is running on port 8081");
});