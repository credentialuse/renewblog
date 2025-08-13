import express from "express";
import { MongoClient } from "mongodb";
import cors from "cors";
import bodyParser from "body-parser";
const app = express();
const port = 5000;

// Middlewarenpm 
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);
const dbName = "blogDB";

async function connectDB() {
  await client.connect();
  console.log("Connected to MongoDB");
  return client.db(dbName).collection("blogConnection");
}

// Route to insert data
app.post("/add-user", async (req, res) => {
  try {
    const collection = await connectDB();
    const result = await collection.insertOne(req.body);
    res.json({ message: "User added", id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Route to get all users
app.get("/users", async (req, res) => {
  try {
    const collection = await connectDB();
    const users = await collection.find({}).toArray(); // Fetch all documents
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
