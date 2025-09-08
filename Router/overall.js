const express = require("express");
const router = express.Router();
const {Count,Counts, Order }  = require("../controller/overall");
const authOrphanage = require("../middleware/authorphanage") 
router.get ("/count", Count)
router.get ("/counts",authOrphanage, Counts)
router.get("/TOrder", Order)

module. exports = router;
