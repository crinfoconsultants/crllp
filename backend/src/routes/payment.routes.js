const express = require("express");
const auth = require("../middlewares/auth.middleware");
const {
  initializePayment,
  verifyPayment,
} = require("../controllers/payment.controller");




const router = express.Router();

router.post("/initialize", auth, initializePayment);
router.get("/verify/:reference", auth, verifyPayment);


  
  
  

module.exports = router;
