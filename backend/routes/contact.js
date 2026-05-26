const express = require("express");
const router = express.Router();
const Contact = require("../models/portfolio");

router.post("/Sortfolio", async (req, res) => {  // ← /Sortfolio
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

module.exports = router;