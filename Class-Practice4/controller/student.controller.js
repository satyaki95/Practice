const student = require("../models/student.model");

class StudentController {
  async createStudent(req, res) {
    try {
      const { name, email, phone, city } = req.body;

      if (!name || !email || !phone || !city) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const newStudent = new student({ name, email, phone, city });

      await newStudent.save();
      res.status(201).json(newStudent);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async getAllStudents(req, res) {
    try {
      const students = await student.find();
      res.status(200).json(students);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

module.exports = new StudentController();
