const express = require('express');
const mongoose = require('mongoose');
const ejs = require('ejs');

const app = express();
const port = 8080;

require('dotenv').config();

const Mongo_Url = process.env.MONGO_URL;

// const Mongo_Url = "mongodb+srv://parvinderbabar_db_user:wanderlust@wanderlust.5juvjh0.mongodb.net/miniAirbnb?retryWrites=true&w=majority";

async function connectDB() {
    try {
        await mongoose.connect(Mongo_Url); 
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error(" Error connecting to MongoDB:", error);
    }   
}

connectDB();

// Middleware to parse JSON requests (if you want to handle POST requests later)
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
