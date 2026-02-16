// import React from "react";
// import "../app.css";

// function EmployeeCard({ employees }) {
//   return (
//     <div className="employee-card">

//       {/* Top Section */}
//       <div className="card-top">
//         <span className="emp-id">ID: {employees.id}</span>
//         <span className={`role-badge ${employees.role.toLowerCase()}`}>
//           {employees.role}
//         </span>
//       </div>

//       {/* Profile Image */}
//       <div className="employee-image">
//         <img src={employees.profile} alt={employees.name} />
//       </div>

//       {/* Details */}
//       <div className="employee-details">
//         <h3>{employees.name}</h3>
//         <p className="designation">{employees.designation}</p>

//         <div className="info">
//           <p><strong>Email:</strong> {employees.email}</p>
//           <p><strong>Contact:</strong> {employees.contact}</p>
//         </div>
//         <div className="button">
//             <button>Edit</button>
//             <button>Delete</button>
//         </div>
//       </div>

//     </div>

//     // <div className="card-body">
//     //   <div className="employee-image">
//     //     <img src={employees.profile} alt={employees.name} />
//     //   </div>

//     //   <div className="employee-details">
//     //     <h3>{employees.name}</h3>
//     //     <p className="designation">{employees.designation}</p>

//     //     <div className="info">
//     //       <p>{employees.email}</p>
//     //       <p>{employees.contact}</p>
//     //     </div>
//     //   </div>
//     // </div>
//   );
// }

// export default EmployeeCard;


import React from "react";
import "../app.css";

function EmployeeCard({ employees }) {
  return (
    <div className="employee-card">

      <div className="card-top-band"></div>

      <div className="card-profile">
        <img src={employees.profile} alt={employees.name} />
      </div>

      <div className="card-content">
        <h3>{employees.name}</h3>
        <p className="designation">{employees.designation}</p>

        <div className="role-id">
          <span className={`role-badge ${employees.role.toLowerCase()}`}>
            {employees.role}
          </span>
          <span className="emp-id">{employees.id}</span>
        </div>

        <div className="divider"></div>

        <div className="info-grid">
          <div>
            <span>Email</span>
            <p>{employees.email}</p>
          </div>

          <div>
            <span>Contact</span>
            <p>{employees.contact}</p>
          </div>
        </div>

        <div className="card-actions">
          <button className="edit-btn">Edit</button>
          <button className="delete-btn">Delete</button>
        </div>
      </div>

    </div>
  );
}

export default EmployeeCard;
