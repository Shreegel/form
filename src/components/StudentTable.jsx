import React from "react";

export default function StudentTable({ students }) {
  const view = (s) => alert(JSON.stringify(s, null, 2)); // simple detail

  return (
    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th style={{width: "70px"}}>S. N.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th style={{width: "130px"}}>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr><td colSpan="5" className="text-center">No records</td></tr>
          ) : students.map((s, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => view(s)}>
                  View Detail
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
