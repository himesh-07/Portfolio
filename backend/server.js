
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Contact = require("./models/portfolio");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/Sortfolio", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    res.status(200).json({ message: "Saved successfully!" });
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/test", (req, res) => {
  res.json({ message: "Server working!" });
});

mongoose.connect("mongodb://Rakesh:Rakesh@ac-zqtis1c-shard-00-00.srw5i2l.mongodb.net:27017,ac-zqtis1c-shard-00-01.srw5i2l.mongodb.net:27017,ac-zqtis1c-shard-00-02.srw5i2l.mongodb.net:27017/?ssl=true&replicaSet=atlas-mls8yj-shard-0&authSource=admin&appName=Cluster0")
  .then(() => console.log(" MongoDB Connected!"))
  .catch((err) => console.log(" Error:", err));

const PORT = 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));