import express from "express";
import Leave from "../models/Leave.js";
import Employee from "../models/Employee.js";

const router = express.Router();

router.post("/apply", async (req, res) => {
    try {
        const { employeeId, startDate, endDate, reason } = req.body;

        const employee = await Employee.findById(employeeId);
        if (!employee) return res.status(404).json({ error: "Employee not found" });

        if (new Date(startDate) < new Date(employee.joiningDate)) {
            return res.status(400).json({ error: "Leave cannot be applied before joining date" });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({ error: "End date cannot be before start date" });
        }

        const leaveDays = (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24) + 1;
        if (leaveDays > employee.leaveBalance) {
            return res.status(400).json({ error: "Not enough leave balance" });
        }

        const overlap = await Leave.findOne({
            employee: employeeId,
            $or: [
                { startDate: { $lte: endDate }, endDate: { $gte: startDate } },
            ],
        });
        if (overlap) {
            return res.status(400).json({ error: "Overlapping leave request exists" });
        }

        const leave = new Leave({ employee: employeeId, startDate, endDate, reason });
        await leave.save();

        res.status(201).json(leave);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({ error: "Invalid status" });
        }

        const leave = await Leave.findById(id).populate("employee");
        if (!leave) return res.status(404).json({ error: "Leave request not found" });

        if (leave.status !== "Pending") {
            return res.status(400).json({ error: "Leave already processed" });
        }

        if (status === "Approved") {
            const leaveDays =
                (new Date(leave.endDate) - new Date(leave.startDate)) / (1000 * 60 * 60 * 24) + 1;

            if (leave.employee.leaveBalance < leaveDays) {
                return res.status(400).json({ error: "Not enough leave balance to approve" });
            }

            leave.employee.leaveBalance -= leaveDays;
            await leave.employee.save();
        }

        leave.status = status;
        await leave.save();

        res.json(leave);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const leaves = await Leave.find().populate("employee", "name department email");
        res.json(leaves);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


export default router;