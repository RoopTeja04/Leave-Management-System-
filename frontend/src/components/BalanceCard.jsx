import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "https://leave-management-system-yl4e.onrender.com";

export default function BalanceCard() {
    const [employees, setEmployees] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [balance, setBalance] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        axios
            .get(`${API_URL}/employees`)
            .then((res) => setEmployees(res.data))
            .catch((err) => console.error(err));
    }, []);

    const fetchBalance = async () => {
        if (!selectedId) return;
        try {
            const res = await axios.get(`${API_URL}/employees/${selectedId}/balance`);
            setBalance(res.data);
            setMessage("");
        } catch (err) {
            setMessage(`Error: ${err.response?.data?.error || err.message}`);
            setBalance(null);
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 mt-6">
            <h2 className="text-2xl font-bold mb-4 text-center">
                Check Leave Balance
            </h2>
            <div className="space-y-4">
                <select
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="w-full p-2 border rounded-lg"
                >
                    <option value="">Select Employee</option>
                    {employees.map((emp) => (
                        <option key={emp._id} value={emp._id}>
                            {emp.name} ({emp.department})
                        </option>
                    ))}
                </select>
                <button
                    onClick={fetchBalance}
                    className="w-full bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700"
                >
                    Get Balance
                </button>
            </div>
            {balance && (
                <div className="mt-6 text-center">
                    <h3 className="text-xl font-semibold">{balance.name}</h3>
                    <p className="text-lg mt-2">
                        Remaining Leave:{" "}
                        <span className="font-bold text-green-600">
                            {balance.leaveBalance} days
                        </span>
                    </p>
                </div>
            )}
            {message && <p className="mt-4 text-center">{message}</p>}
        </div>
    );
}
