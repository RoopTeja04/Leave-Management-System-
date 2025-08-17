import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "https://leave-management-system-yl4e.onrender.com";

export default function LeaveList() {
    const [leaves, setLeaves] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchLeaves();
    }, []);

    const fetchLeaves = async () => {
        try {
            const res = await axios.get(`${API_URL}/leaves`);
            setLeaves(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const updateLeaveStatus = async (id, status) => {
        try {
            await axios.patch(`${API_URL}/leaves/${id}`, { status });
            setMessage(`Leave ${status.toLowerCase()} successfully`);
            fetchLeaves(); // refresh list
        } catch (err) {
            setMessage(`Error: ${err.response?.data?.error || err.message}`);
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6 mt-6">
            <h2 className="text-2xl font-bold mb-4 text-center">HR Dashboard</h2>
            {leaves.length === 0 ? (
                <p className="text-center">No leave requests found</p>
            ) : (
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="p-2 border">Employee</th>
                            <th className="p-2 border">Dates</th>
                            <th className="p-2 border">Reason</th>
                            <th className="p-2 border">Status</th>
                            <th className="p-2 border">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaves.map((leave) => (
                            <tr key={leave._id} className="text-center">
                                <td className="p-2 border">
                                    {leave.employee?.name} <br />
                                    <span className="text-sm text-gray-500">
                                        {leave.employee?.department}
                                    </span>
                                </td>
                                <td className="p-2 border">
                                    {new Date(leave.startDate).toLocaleDateString()} →{" "}
                                    {new Date(leave.endDate).toLocaleDateString()}
                                </td>
                                <td className="p-2 border">{leave.reason}</td>
                                <td className="p-2 border">{leave.status}</td>
                                <td className="p-2 border space-x-2">
                                    {leave.status === "Pending" ? (
                                        <>
                                            <button
                                                onClick={() => updateLeaveStatus(leave._id, "Approved")}
                                                className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => updateLeaveStatus(leave._id, "Rejected")}
                                                className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700"
                                            >
                                                Reject
                                            </button>
                                        </>
                                    ) : (
                                        <span className="text-gray-500">Processed</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            {message && <p className="mt-4 text-center">{message}</p>}
        </div>
    );
}
