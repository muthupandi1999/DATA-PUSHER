const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require("./routes/index");


const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'))

app.use("/v1", routes)


app.get('/', (req, res) => res.json({ success: true, message: 'Data Pusher API' }));

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, message: err.message })
})


module.exports = app;





