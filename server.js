const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({
        message: "GitHub company practice"
    });
});
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        timestamp: new Date().toISOString()
    });
});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});