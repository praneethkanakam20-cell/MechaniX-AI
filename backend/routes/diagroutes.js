const express = require("express");
const router = express.Router();
const {diag} = require("../controllers/diagnosis");
router.post("/",diag);
module.exports=router;