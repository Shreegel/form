import React, { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

const LOCAL_KEY = "students";

export default function App() {
  const [students, setStudents] = useState([]);
  const [tab, setTab] = useState("add"); // 'add' | 'view'

  // 1) load from localStorage; 2) if empty, seed from /students.json
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (saved) {
      setStudents(JSON.parse(saved));
      return;
    }
    fetch("/students.json")
      .then((r) => r.json())
      .then((payload) => {
        const initial = Array.isArray(payload) ? payload : [payload];
        setStudents(initial);
        localStorage.setItem(LOCAL_KEY, JSON.stringify(initial));
      })
      .catch(() => setStudents([]));
  }, []);

  const addStudent = (student) => {
    setStudents((prev) => {
      const next = [...prev, student];
      localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
      return next;
    });
    setTab("view");
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="m-0">Student Record System</h3>
        <div className="btn-group">
          <button
            className={`btn btn-outline-primary ${tab === "add" ? "active" : ""}`}
            onClick={() => setTab("add")}
          >
            Add Record
          </button>
          <button
            className={`btn btn-outline-primary ${tab === "view" ? "active" : ""}`}
            onClick={() => setTab("view")}
          >
            View Record
          </button>
        </div>
      </div>

      {tab === "add" ? (
        <StudentForm onSubmit={addStudent} />
      ) : (
        <StudentTable students={students} />
      )}
    </div>
  );
}
