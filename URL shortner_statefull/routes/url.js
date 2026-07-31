const express = require("express");
const router = express.Router();
const { generateshorturl, getshortUrl, handleAnalytics } = require("../controllers/url");
router.post("/", generateshorturl);
router.get("/:shortId", getshortUrl);
router.get("/analytics/:shortId", handleAnalytics);

module.exports = router;
    