require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { apiRouter } = require('./routers');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cookieParser())
mongoose.connect(process.env.MONGO_URL).then((res) => {
    console.log("MongoDb connected Sucessfully...");

}).catch((err) => { console.log(err) });

app.use("/api", apiRouter)

app.listen(process.env.PORT, () => {
    console.log(`server starts on port ${process.env.PORT}`);

})
