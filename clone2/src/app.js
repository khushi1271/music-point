const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());


const authRoutes = require("./route/auth.routes");
app.use("/api/auth", authRoutes);



module.exports = app;