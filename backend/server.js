const express = require("express");
const cors = require("cors");
require("dotenv").config();
const groq = require("./config/groq");
const daigrouter = require("./routes/diagroutes");
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/diagnose",daigrouter);
app.get("/",(req,res)=>{
    res.status(200).json({
        message : "Auto-diag backend was running"
    });
});
app.listen(process.env.PORT || 5000,()=>{
    console.log(`Server is running on the port ${5000}...`);
});