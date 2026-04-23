const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/lostfound");

app.use("/api", require("./routes/auth"));
app.use("/api/items", require("./routes/items"));

app.listen(5000, () => console.log("Server running on 5000"));
