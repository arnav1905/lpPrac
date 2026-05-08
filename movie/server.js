const express = require("express");
const app = express();
const path = require("path");

// serve static files
app.use(express.static(path.join(__dirname, "public")));

// route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// start server
app.listen(3000, () => {
    console.log("Movie Booking App running on http://localhost:3000");
});