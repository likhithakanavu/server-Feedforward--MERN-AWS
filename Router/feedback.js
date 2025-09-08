const express = require("express");
const router = express.Router();
const authDonar = require("../middleware/authdonar") 
const {Insert, View, Delete  }  = require("../controller/feedback");
router.post ("/feed",authDonar, Insert)
router.get ("/view", View)
router.delete ("/delete/:id", Delete)



module. exports = router;