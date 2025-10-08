const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");
const multer = require("multer");

// Configure multer (store files in 'public/uploads')
const upload = multer({ dest: "public/uploads/" });

// View all records
router.get("/", employeeController.view);

// Add new record
router.get("/adduser", employeeController.adduser);
router.post("/adduser", upload.single("profile_image"), employeeController.save);

// Edit record form
router.get("/edituser/:id", employeeController.edituser);

// Update record (post data from form)
router.post("/updateuser/:id", upload.single("profile_image"), employeeController.update);

// delete record form
router.get("/deleteuser/:id", employeeController.delete);



module.exports = router;
