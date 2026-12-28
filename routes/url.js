const express = require("express");
const router = express.Router();
const {handleGenerateNewshortUrl,handleGetAnalytics} = require("../controllers/url");
 
router.post("/",handleGenerateNewshortUrl);
router.get("/analytics/:shortId",handleGetAnalytics);
module.exports = router ;