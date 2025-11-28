function StudentTable({ students, searchTerm }) {
  if (students.length === 0) {
    return (
      <div className="no-results">
        <p>No students found matching "{searchTerm}"</p>
      </div>
    )
  }

  return (
    <div className="students-list">
      <table className="students-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.rollNo}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td className={`grade grade-${student.grade.replace('+', 'plus')}`}>
                {student.grade}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable
