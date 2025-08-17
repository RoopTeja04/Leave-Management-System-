import { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import LeaveForm from "./components/LeaveForm";
import LeaveList from "./components/LeaveList";
import BalanceCard from "./components/BalanceCard";

function App() {
  const [activeTab, setActiveTab] = useState("employee");

  const renderContent = () => {
    switch (activeTab) {
      case "employee":
        return <EmployeeForm />;
      case "leave":
        return <LeaveForm />;
      case "dashboard":
        return <LeaveList />;
      case "balance":
        return <BalanceCard />;
      default:
        return <EmployeeForm />;
    }
  };

  const tabs = [
    { key: "employee", label: "Add Employee" },
    { key: "leave", label: "Apply Leave" },
    { key: "dashboard", label: "HR Dashboard" },
    { key: "balance", label: "Leave Balance" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Leave Management System
      </h1>

      <div className="border-b mb-6">
        <div className="flex flex-col space-y-2 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-2 text-base sm:text-lg font-medium relative text-left sm:text-center ${activeTab === tab.key
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-gray-800"
                }`}
            >
              {tab.label}

              {activeTab === tab.key && (
                <span className="hidden sm:block absolute left-0 right-0 -bottom-[2px] h-[3px] bg-blue-600 rounded-full"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div>{renderContent()}</div>
    </div>
  );
}

export default App;