const express = require("express");
const router = express.Router();
const studentController = require("../controller/student.controller");

router.post("/create/student", studentController.createStudent);
router.get("/students", studentController.getAllStudents);

module.exports = router;
