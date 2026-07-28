import { useEffect, useState } from "react";
import StudentCard from "../StudentCard/StudentCard";

export default function Students() {

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Eslam",
      age: 22,
    },
    {
      id: 2,
      name: "Loay",
      age: 21,
    },
    {
      id: 3,
      name: "Moscow",
      age: 23,
    },
  ]);

  
  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  
  useEffect(() => {
    console.log("Render");
  });

  
  useEffect(() => {
    console.log("Students Updated");
  }, [students]);

  
  useEffect(() => {
    return () => {
      console.log("Component Unmounted");
    };
  }, []);

  function addStudent() {

    const newStudent = {
      id: students.length + 1,
      name: "New Student",
      age: 18,
    };

    setStudents([...students, newStudent]);
  }

  function deleteStudent(id) {

    const newStudents = students.filter((student) => {
      return student.id !== id;
    });

    setStudents(newStudents);
  }

  return (
    <div className="container">

      <div className="d-flex justify-content-between align-items-center my-4">

        <h2>Students</h2>

        <button
          className="btn btn-success"
          onClick={addStudent}
        >
          Add Student
        </button>

      </div>

      <div className="row">

        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            deleteStudent={deleteStudent}
          />
        ))}

      </div>

    </div>
  );
}