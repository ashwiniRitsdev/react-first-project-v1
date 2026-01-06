import React, { useState } from "react";

const EmployeeDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "John Doe",
      role: "Developer",
      department: "Engineering",
      status: "Leave",
      joinTime: null,
      leaveTime: null,
      workingHours: "0h",
      salary: 45000,
      hireDate: new Date("2020-05-15"),
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "Designer",
      department: "Design",
      status: "Leave",
      joinTime: null,
      leaveTime: null,
      workingHours: "0h",
      salary: 40000,
      hireDate: new Date("2021-03-10"),
    },
  ]);

  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newSalary, setNewSalary] = useState("");
  const [newDept, setNewDept] = useState("");

  const addEmployee = () => {
    if (!newName || !newRole || !newSalary || !newDept) return;
    setEmployees([
      ...employees,
      {
        id: Date.now(),
        name: newName,
        role: newRole,
        department: newDept,
        status: "Leave",
        joinTime: null,
        leaveTime: null,
        workingHours: "0h",
        salary: parseInt(newSalary),
        hireDate: new Date(),
      },
    ]);
    setNewName("");
    setNewRole("");
    setNewSalary("");
    setNewDept("");
  };

  const joinWork = (id) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? { ...emp, status: "Working", joinTime: new Date(), leaveTime: null }
          : emp
      )
    );
  };

  const leaveWork = (id) => {
    setEmployees(
      employees.map((emp) => {
        if (emp.id === id && emp.joinTime) {
          const leave = new Date();
          const diffMs = leave - emp.joinTime;
          const hours = (diffMs / (1000 * 60 * 60)).toFixed(2);
          return {
            ...emp,
            status: "Leave",
            leaveTime: leave,
            workingHours: `${hours} h`,
          };
        }
        return emp;
      })
    );
  };

  const removeEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const workingCount = employees.filter((e) => e.status === "Working").length;
  const leaveCount = employees.filter((e) => e.status === "Leave").length;
  const totalSalary = employees.reduce((acc, emp) => acc + emp.salary, 0);
  const avgSalary =
    employees.length > 0 ? Math.round(totalSalary / employees.length) : 0;
  const maxSalary = employees.length > 0 ? Math.max(...employees.map((e) => e.salary)) : 0;
  const minSalary = employees.length > 0 ? Math.min(...employees.map((e) => e.salary)) : 0;

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <button
          onClick={() => setIsLoggedIn(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">Company Dashboard</h2>
        <nav className="flex flex-col gap-4 text-gray-700">
          <button className="hover:text-blue-600">Dashboard</button>
          <button className="hover:text-blue-600">Attendance</button>
          <button className="hover:text-blue-600">Leave Management</button>
          <button className="hover:text-blue-600">Employees</button>
          <button className="hover:text-blue-600">Reports</button>
        </nav>
        <button
          onClick={() => setIsLoggedIn(false)}
          className="mt-auto text-red-600 border border-red-600 px-4 py-2 rounded hover:bg-red-50"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        {/* Attendance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Employees" value={employees.length} />
          <StatCard title="Working Now" value={workingCount} color="text-green-600" />
          <StatCard title="On Leave" value={leaveCount} color="text-orange-500" />
          <StatCard title="Total Salary" value={`₹${totalSalary}`} color="text-purple-500" />
        </div>

        {/* Add Employee */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Add Employee</h2>
          <div className="flex gap-4 flex-col md:flex-row">
            <input
              type="text"
              placeholder="Employee Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="Role"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="Department"
              value={newDept}
              onChange={(e) => setNewDept(e.target.value)}
              className="border p-2 rounded w-full"
            />
            <input
              type="number"
              placeholder="Salary"
              value={newSalary}
              onChange={(e) => setNewSalary(e.target.value)}
              className="border p-2 rounded w-full"
            />
            <button
              onClick={addEmployee}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Add
            </button>
          </div>
        </div>

        {/* Employee Table */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Employee List</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b bg-gray-100">
                <tr className="text-left">
                  <th>Name</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Join Time</th>
                  <th>Leave Time</th>
                  <th>Working Hours</th>
                  <th>Salary</th>
                  <th>Hire Date</th>
                  <th>Tenure</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id} className="border-b">
                    <td className="py-2">{emp.name}</td>
                    <td>{emp.role}</td>
                    <td>{emp.department}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded-full ${
                          emp.status === "Working"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {emp.status}
                      </span>
                    </td>
                    <td>{emp.joinTime ? emp.joinTime.toLocaleTimeString() : "--"}</td>
                    <td>{emp.leaveTime ? emp.leaveTime.toLocaleTimeString() : "--"}</td>
                    <td>{emp.workingHours}</td>
                    <td>₹{emp.salary}</td>
                    <td>{emp.hireDate.toLocaleDateString()}</td>
                    <td>
                      {Math.floor(
                        (new Date() - emp.hireDate) / (1000 * 60 * 60 * 24 * 365)
                      )}{" "}
                      yrs
                    </td>
                    <td className="space-x-2">
                      {emp.status === "Leave" ? (
                        <button
                          onClick={() => joinWork(emp.id)}
                          className="text-green-600"
                        >
                          Join
                        </button>
                      ) : (
                        <button
                          onClick={() => leaveWork(emp.id)}
                          className="text-orange-600"
                        >
                          Leave
                        </button>
                      )}
                      <button
                        onClick={() => removeEmployee(emp.id)}
                        className="text-red-600 ml-2"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color = "text-black" }) => (
  <div className="bg-white rounded-xl p-5 shadow hover:shadow-lg transition">
    <p className="text-gray-500">{title}</p>
    <h2 className={`text-2xl font-bold ${color}`}>{value}</h2>
  </div>
);

export default EmployeeDashboard;
