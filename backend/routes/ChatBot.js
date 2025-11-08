const express = require("express");
const router = express.Router();
const { handleChat } = require("../controllers/ChatBot"); // controller file

router.post("/", handleChat); // path will be combined with prefix in index.js

module.exports = router;
