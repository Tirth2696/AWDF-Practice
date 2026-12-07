
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/awdf_db")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Home API
app.get("/", (req, res) => {
    res.send("AWDF Backend Server is Running!");
});

// CREATE
app.post("/users", async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ
app.get("/users", async (req, res) => {
    res.json(await User.find());
});

// UPDATE
app.put("/users/:id", async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(user);
});

// DELETE
app.delete("/users/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
