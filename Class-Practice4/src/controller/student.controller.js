const student = require("../models/student.model");

class StudentController {
  // Create a new student
  async createStudent(req, res) {
    try {
      const { name, email, phone, city } = req.body;

      if (!name || !email || !phone || !city) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const newStudent = new student({ name, email, phone, city });

      const { deleted, toggleStatus, ...studentData } = await newStudent.save();
      res.status(201).json(studentData);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Get all students (excluding deleted and toggled off)
  async getAllStudents(req, res) {
    try {
      const students = await student.find(
        {
          toggleStatus: true,
          deleted: false,
        },
        { deleted: 0, toggleStatus: 0 },
      );
      res.status(200).json(students);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Get a student by name
  async getStudentByName(req, res) {
    try {
      const { name } = req.query;
      const studentByName = await student.findOne({ name, deleted: false });
      if (!studentByName) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.status(200).json(studentByName);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Delete a student by ID (soft delete)
  async deleteStudent(req, res) {
    try {
      const { id } = req.params;
      const deleteStudentData = await student.findById(id);
      if (deleteStudentData.deleted) {
        return res.status(400).json({ message: "Student already deleted" });
      }
      deleteStudentData.deleted = true;
      await deleteStudentData.save();

      res.status(200).json({
        message: "Student deleted successfully",
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Toggle the status of a student by ID
  async toggleStudentStatus(req, res) {
    try {
      const { id } = req.params;
      const studentToToggle = await student.findOne(
        { _id: id, deleted: false },
        { deleted: 0 },
      );
      studentToToggle.toggleStatus = !studentToToggle.toggleStatus;
      await studentToToggle.save();
      res.status(200).json(studentToToggle);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

module.exports = new StudentController();
