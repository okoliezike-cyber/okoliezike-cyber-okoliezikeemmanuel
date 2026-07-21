const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Store all scanned devices
let devices = [];

// Home route
app.get("/", (req, res) => {
    res.send("Device Info Backend Running");
});

// Receive device information
app.post("/device", (req, res) => {

    const device = {
        ...req.body,
        ip: req.ip,
        time: new Date().toLocaleString()
    };

    devices.push(device);

    console.log(device);

    res.json({
        message: "Device information received successfully!"
    });
});

// View all scanned devices
app.get("/devices", (req, res) => {
    res.json(devices);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});