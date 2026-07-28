export default function StudentCard({ student, deleteStudent }) {
  return (
    <div className="col-md-4 mb-4">

      <div className="card shadow p-3">

        <h4>{student.name}</h4>

        <p>Age : {student.age}</p>

        <button
          className="btn btn-danger"
          onClick={() => deleteStudent(student.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}