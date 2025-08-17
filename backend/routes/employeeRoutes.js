import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { name, email, department, joiningDate } = req.body;
        const existing = await Employee.findOne({ email });
        if (existing) return res.status(400).json({ error: "Employee already exists" });

        const employee = new Employee({ name, email, department, joiningDate });
        await employee.save();
        res.status(201).json(employee);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/", async (req, res) => {
    const employees = await Employee.find();
    res.json(employees);
});

router.get("/:id/balance", async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await Employee.findById(id);
        if (!employee) return res.status(404).json({ error: "Employee not found" });

        res.json({ employeeId: id, name: employee.name, leaveBalance: employee.leaveBalance });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


export default router;