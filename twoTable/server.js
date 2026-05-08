const express = require("express");

const app = express();

app.set("view engine", "ejs");

app.use(express.static("public"));

const students = [
    {
        name: "Amit",
        result: "Pass",
        cgpa: 8.1
    },
    {
        name: "Sneha",
        result: "Pass",
        cgpa: 9.0
    },
    {
        name: "Rohan",
        result: "Fail",
        cgpa: 5.2
    },
    {
        name: "Pooja",
        result: "Pass",
        cgpa: 7.8
    }
];

app.get("/", (req, res) => {
    res.render("index", { students });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});