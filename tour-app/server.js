const express = require("express");

const app = express();

app.set("view engine", "ejs");

app.use(express.static("public"));

const places = [
    {
        name: "Taj Mahal",
        city: "Agra",
        img: "https://images.unsplash.com/photo-1564507592333-c60657eea523"
    },
    {
        name: "Gateway of India",
        city: "Mumbai",
        img: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7"
    },
    {
        name: "Jaipur Palace",
        city: "Jaipur",
        img: "https://images.unsplash.com/photo-1477587458883-47145ed94245"
    },
    {
        name: "Kerala Backwaters",
        city: "Kerala",
        img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944"
    }
];

app.get("/", (req, res) => {
    res.render("index", { places });
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});