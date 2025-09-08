const express = require('express');
const router = express.Router();
const {Userreg, Login, User,Usera, Delete,Update,ProUpdate,Orph,Single} = require('../controller/Donar');
const authDonar = require("../middleware/authdonar") 
const multer = require("multer");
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
router.post("/reg", Userreg );
router.post("/login", Login)
router.get("/view", Usera)

router.get("/vieww", authDonar, User)

router.get("/singleview/:id", Single)

router.get("/orph", Orph)
router.delete("/delete/:id", Delete)
router.put("/update/:id", Update)
router.put("/profileupdate/:id",imageUpload.single('image'), ProUpdate)




module.exports= router;