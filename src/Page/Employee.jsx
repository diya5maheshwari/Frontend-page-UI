import React from "react";
import "../app.css";
import EmployeeCard from "../components/EmployeeCard";
import { employees } from "../data/data";

function Employee() {
  return (
    <div className="employee-container">
      {/* ===== Top Header Section ===== */}
      <div className="employee-header">
        <div className="header-left">
          <h1>Employee Directory</h1>
          <p>Professional ID cards for all team members</p>
        </div>

        <div className="header-right">
          <input
            type="text"
            placeholder="Search by name or ID"
            className="search-input"
          />
          <button className="add-btn">+ Add User</button>
        </div>
      </div>

      {/* ===== Sort Section ===== */}
      <div className="sort-section">
        <span className="sort-label">Sort by</span>

        <div className="sort-options">
          <button className="active">Name</button>
          <button>Email</button>
          <button>Role</button>
        </div>
      </div>

      {/* <div className="stats-row">
        <div className="stat-box">
          <h4>Total Employees</h4>
          <p>{employees.length}</p>
        </div>

        <div className="stat-box">
          <h4>Admins</h4>
          <p>{employees.filter((e) => e.role === "Admin").length}</p>
        </div>

        <div className="stat-box">
          <h4>Users</h4>
          <p>{employees.filter((e) => e.role === "User").length}</p>
        </div>
      </div> */}

      <div className="cards-grid">
        {employees.map((emp) => (
          <EmployeeCard key={emp.id} employees={emp} />
        ))}
      </div>
    </div>
  );
}

export default Employee;
