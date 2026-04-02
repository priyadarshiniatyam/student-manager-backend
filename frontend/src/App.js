import React, { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
  const [refresh, setRefresh] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const triggerRefresh = () => {
    setRefresh(!refresh);
  };

  return (
    <div>
      <h1>Student Management System</h1>

      <AddStudent
        refresh={triggerRefresh}
        selectedStudent={selectedStudent}
        clearSelection={() => setSelectedStudent(null)}
      />

      <StudentList
        refresh={refresh}
        onEdit={(student) => setSelectedStudent(student)}
      />
    </div>
  );
}

export default App;