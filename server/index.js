require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { apiRouter } = require('./routers');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true,
}));

app.use("/api", apiRouter);

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDb connected Sucessfully...");

        app.listen(process.env.PORT, () => {
            console.log(`server starts on port ${process.env.PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};

startServer();
