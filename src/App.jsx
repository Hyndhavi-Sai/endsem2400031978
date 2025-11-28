import { useState, useMemo } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import StudentTable from './components/StudentTable'

function App() {
  // Sample student data
  const allStudents = [
    { id: 1, rollNo: 'CS101', name: 'Alice Johnson', email: 'alice@example.com', grade: 'A' },
    { id: 2, rollNo: 'CS102', name: 'Bob Smith', email: 'bob@example.com', grade: 'B' },
    { id: 3, rollNo: 'CS103', name: 'Charlie Brown', email: 'charlie@example.com', grade: 'A' },
    { id: 4, rollNo: 'CS104', name: 'Diana Prince', email: 'diana@example.com', grade: 'A+' },
    { id: 5, rollNo: 'CS105', name: 'Ethan Hunt', email: 'ethan@example.com', grade: 'B+' },
    { id: 6, rollNo: 'CS106', name: 'Fiona Green', email: 'fiona@example.com', grade: 'A' },
    { id: 7, rollNo: 'CS107', name: 'George Miller', email: 'george@example.com', grade: 'C' },
    { id: 8, rollNo: 'CS108', name: 'Hannah Wilson', email: 'hannah@example.com', grade: 'A' },
  ]

  const [searchTerm, setSearchTerm] = useState('')

  // Filter students based on search term (name or roll number)
  const filteredStudents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()

    if (!term) {
      return allStudents
    }

    return allStudents.filter((student) => {
      const nameMatch = student.name.toLowerCase().includes(term)
      const rollMatch = student.rollNo.toLowerCase().includes(term)
      return nameMatch || rollMatch
    })
  }, [searchTerm, allStudents])

  return (
    <div className="container">
      <h1 className="title">Student Portal</h1>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        resultCount={filteredStudents.length}
      />

      <StudentTable
        students={filteredStudents}
        searchTerm={searchTerm}
      />
    </div>
  )
}

export default App
