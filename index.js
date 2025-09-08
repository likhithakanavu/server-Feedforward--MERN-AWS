const express = require('express');
const cors = require("cors");
const app = express(); 
const ConnectToMongoDb = require('./db');
ConnectToMongoDb();

const PORT =7003;
app.use(cors());
app.use(express.json());

app.use("/admin", require("./Router/admin"))
app.use("/donar", require("./Router/Donar"))
app.use("/upload", express.static('./uploads'))
app.use("/feedback", require('./Router/feedback'))
app.use("/overall", require('./Router/overall'))
app.use("/package", require('./Router/package'))
app.use("/order", require('./Router/order'))





app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
    
})


// https://annamrita.org/our-programs/annamrita-karuna/