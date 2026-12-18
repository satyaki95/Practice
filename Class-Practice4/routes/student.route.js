const express = require("express");
const router = express.Router();
const studentController = require("../controller/student.controller");

router.post("/create/student", studentController.createStudent);
router.get("/students", studentController.getAllStudents);
router.get("/student", studentController.getStudentByName);
router.post("/delete/student/:id/", studentController.deleteStudent);
router.post("/toggle/student/:id/", studentController.toggleStudentStatus);

module.exports = router;
