const employee = require("../models/employee.model");

class employeeController {
  // Employee Home Page
  async employeeHome(req, res) {
    try {
      return res.render("pages/employeeHome", { activePage: "home" });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Get All Employee
  async getAllEmployee(req, res) {
    try {
      const data = await employee
        .find({ isDeleted: false })
        .sort({ createdAt: -1 });

      if (!data) {
        return res
          .status(404)
          .json({ success: false, message: "No employee found" });
      }

      return res.render("pages/employeeList", {
        activePage: "employees",
        data,
      });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Add Employee
  async addEmployee(req, res) {
    try {
      return res.render("pages/createEmployee", { activePage: "employees" });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Create Employee
  async createEmployee(req, res) {
    try {
      const { name, email, phone, city } = req.body;

      if (!name || !email || !phone || !city) {
        return res
          .status(400)
          .json({ success: false, message: "All fields are required" });
      }

      const newEmployee = new employee({
        name,
        email,
        phone,
        city,
      });

      const savedEmployee = await newEmployee.save();

      return res.redirect("/api/employeeList");
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Edit Employee
  async editEmployee(req, res) {
    try {
      const { id } = req.params;

      const employeeData = await employee.findById(id);

      if (!employeeData) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      return res.render("pages/editEmployee", {
        activePage: "employees",
        employeeData,
      });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Update Employee
  async updateEmployee(req, res) {
    try {
      const { id } = req.params;
      const { name, email, phone, city } = req.body;

      const updatedEmployee = await employee.findByIdAndUpdate(
        id,
        { name, email, phone, city },
        { new: true },
      );

      if (!updatedEmployee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      return res.redirect("/api/employeeList");
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // soft Delete Employee
  async deleteEmployee(req, res) {
    try {
      const { id } = req.params;

      const deletedEmployee = await employee.findByIdAndUpdate(id, {
        isDeleted: true,
      });

      if (!deletedEmployee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      return res.redirect("/api/employeeList");
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Recover Employee
  async recoverEmployee(req, res) {
    try {
      const { id } = req.params;

      const recoveredEmployee = await employee.findByIdAndUpdate(
        id,
        { isDeleted: false },
        { new: true },
      );

      if (!recoveredEmployee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      return res.redirect("/api/employeeList");
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Active Employee
  async activeEmployee(req, res) {
    try {
      const { id } = req.params;

      const activeEmployee = await employee.findById(id);

      if (!activeEmployee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      activeEmployee.isActive = !activeEmployee.isActive;
      await activeEmployee.save();

      return res.redirect("/api/employeeList");
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Permanent Delete Employee
  async permanentDeleteEmployee(req, res) {
    try {
      const { id } = req.params;
      const deletedEmployee = await employee.findByIdAndDelete(id);

      if (!deletedEmployee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      return res.redirect("/api/admin");
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  // Admin Page
  async admin(req, res) {
    try {
      const deletedEmployees = await employee.find({
        isDeleted: true,
        isActive: true,
      });
      return res.render("pages/admin", {
        activePage: "admin",
        deletedEmployees,
      });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }
}

module.exports = new employeeController();
