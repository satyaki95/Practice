const express = require("express");

const employeeRouter = express.Router();
const employeeController = require("../controllers/employee.controller");

employeeRouter.get("/", employeeController.employeeHome);
employeeRouter.get("/employeeList", employeeController.getAllEmployee);
employeeRouter.get("/add", employeeController.addEmployee);
employeeRouter.post("/create", employeeController.createEmployee);
employeeRouter.get("/edit/:id", employeeController.editEmployee);
employeeRouter.post("/update/:id", employeeController.updateEmployee);
employeeRouter.get("/delete/:id", employeeController.deleteEmployee);
employeeRouter.get("/admin", employeeController.admin);
employeeRouter.get("/recover/:id", employeeController.recoverEmployee);
employeeRouter.get("/active/:id", employeeController.activeEmployee);
employeeRouter.get(
  "/permanentDelete/:id",
  employeeController.permanentDeleteEmployee,
);

module.exports = employeeRouter;
