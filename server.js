const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({
        message: "GitHub company practice"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});