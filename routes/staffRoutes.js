const express = require("express");
const router = express.Router();
const staffController = require("../controllers/staffController");

router.get("/test", (req, res) => {
  res.json({ message: "API working" });
});

router.get("/staff", staffController.getAllStaff);
router.get("/staff/:id", staffController.getSingleStaff);
router.post("/staff", staffController.createStaff);
router.put("/staff/:id", staffController.updateStaff);
router.delete("/staff/:id", staffController.deleteStaff);

module.exports = router;