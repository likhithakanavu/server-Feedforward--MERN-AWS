const express = require("express");
const router = express.Router();
const { Insert, View, Delete, StatusUpdate, ViewSingle} = require("../controller/Package");
const multer = require("multer");
const authOrphanage = require("../middleware/authorphanage") 
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now();
      cb(null, uniqueSuffix + "-" + file.originalname);
    },
  });
  const imageUpload = multer({ storage: storage });

router.post("/insert", imageUpload.single('image'), Insert)
router.get("/Singlepackage/:id",ViewSingle )
router.get("/view",  View )


router.delete("/delete/:id", Delete)
router.put("/update/:id",imageUpload.single('image'), StatusUpdate)



module.exports  = router; 