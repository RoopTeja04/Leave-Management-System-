import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "https://leave-management-system-yl4e.onrender.com";

export default function LeaveForm() {
    const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState({
        employeeId: "",
        startDate: "",
        endDate: "",
        reason: "",
    });

    const [message, setMessage] = useState("");

    useEffect(() => {
        axios
            .get(`${API_URL}/employees`)
            .then((res) => setEmployees(res.data))
            .catch((err) => console.error(err));
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${API_URL}/leaves/apply`, form);
            setMessage(`Leave applied: ${res.data.status}`);
            setForm({ employeeId: "", startDate: "", endDate: "", reason: "" });
        } catch (err) {
            setMessage(`Error: ${err.response?.data?.error || err.message}`);
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 mt-6">
            <h2 className="text-2xl font-bold mb-4 text-center">Apply for Leave</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <select
                    name="employeeId"
                    value={form.employeeId}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                    required
                >
                    <option value="">Select Employee</option>
                    {employees.map((emp) => (
                        <option key={emp._id} value={emp._id}>
                            {emp.name} ({emp.department})
                        </option>
                    ))}
                </select>
                <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                    required
                />
                <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                    required
                />
                <textarea
                    name="reason"
                    placeholder="Reason for leave"
                    value={form.reason}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                    required
                ></textarea>
                <button
                    type="submit"
                    className="w-full bg-green-600 text-white p-2 rounded-lg hover:bg-green-700"
                >
                    Apply Leave
                </button>
            </form>
            {message && <p className="mt-4 text-center">{message}</p>}
        </div>
    );
}
