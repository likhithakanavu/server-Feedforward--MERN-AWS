const express = require('express');
const router = express.Router();
const {Insert, View, Delete , Check,Update, Get,Updatep,DonationC,PayGet,DonationH,UpDone} = require('../controller/Order');
authDonar = require('../middleware/authdonar')


router.post("/insert",authDonar, Insert );

router.get("/view", View)
router.get("/get",authDonar , Get )
router.get("/payment", PayGet )
router.get("/DontCldr",authDonar, DonationC )
router.get("/Donthistory",authDonar, DonationH )


router.get("/check", Check)
router.delete("/delete/:id", Delete)
router.put("/update/:id", Update)
router.put("/updatep/:id", Updatep)
router.put("/upDone/:id", UpDone)




module.exports= router;