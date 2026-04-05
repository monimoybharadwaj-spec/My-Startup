const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* DATABASE CONNECT */
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

/* MODEL */
const Lead = mongoose.model("Lead", {
    name: String,
    budget: String,
    requirement: String,
    createdAt: { type: Date, default: Date.now }
});

/* ROUTE TO SAVE DATA */
app.post("/lead", async (req, res) => {
    const { name, budget, requirement } = req.body;

    const newLead = new Lead({ name, budget, requirement });
    await newLead.save();

    res.json({ message: "Lead Saved" });
});

/* VIEW ALL LEADS */
app.get("/leads", async (req, res) => {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
});

/* SERVER */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));