import { useState } from "react";
import "./App.css";

function App() {
  const [employee, setEmployee] = useState("");
  const [reason, setReason] = useState("");
  const [leaves, setLeaves] = useState([]);
  const [filter, setFilter] = useState("");

  // Apply Leave
  const applyLeave = (e) => {
    e.preventDefault();

    if (employee === "" || reason === "") {
      alert("Please fill all fields");
      return;
    }

    const newLeave = {
      id: Date.now(),
      employee,
      reason,
      status: "Pending",
    };

    setLeaves([...leaves, newLeave]);
    setEmployee("");
    setReason("");
  };

  // HR Update Status
  const updateStatus = (id, newStatus) => {
    const updatedLeaves = leaves.map((leave) =>
      leave.id === id ? { ...leave, status: newStatus } : leave
    );

    setLeaves(updatedLeaves);
  };

  // Filter
  const filteredLeaves = leaves.filter((leave) =>
    leave.employee.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h1>HR Employee Leave Management Tool</h1>

      <form className="form" onSubmit={applyLeave}>
        <input
          type="text"
          placeholder="Employee Name"
          value={employee}
          onChange={(e) => setEmployee(e.target.value)}
        />

        <textarea
          placeholder="Reason for Leave"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        ></textarea>

        <button type="submit">Apply Leave</button>
      </form>

      <br />

      <input
        className="filter"
        type="text"
        placeholder="Filter by Employee"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <h2>Leave History</h2>

      {filteredLeaves.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        filteredLeaves.map((leave) => (
          <div className="card" key={leave.id}>
            <h3>{leave.employee}</h3>

            <p>
              <b>Reason:</b> {leave.reason}
            </p>

            <p>
              <b>Status:</b>{" "}
              <span
                className={
                  leave.status === "Approved"
                    ? "approved"
                    : leave.status === "Rejected"
                    ? "rejected"
                    : "pending"
                }
              >
                {leave.status}
              </span>
            </p>

            <div className="button-group">
              <button
                type="button"
                className="approveBtn"
                onClick={() => updateStatus(leave.id, "Approved")}
              >
                Approve
              </button>

              <button
                type="button"
                className="rejectBtn"
                onClick={() => updateStatus(leave.id, "Rejected")}
              >
                Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;