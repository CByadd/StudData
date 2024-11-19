import React, { useEffect, useState } from "react";
import { db } from "../firebase"; // Import the Firebase config
import { collection, getDocs } from "firebase/firestore"; // Firebase methods to get documents

const AllAdmin = () => {
  const [students, setStudents] = useState([]); // To store the students' data

  // Fetch students data from Firebase
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const studentsRef = collection(db, "Users"); // Reference to "Users" collection
        const snapshot = await getDocs(studentsRef); // Get all student documents

        const studentsList = snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name,
            email: data.email,
            subjects: data.subjects || {}
          };
        });

        setStudents(studentsList); // Set the students data to state
      } catch (error) {
        console.error("Error fetching students data:", error);
      }
    };

    fetchStudents(); // Call the function to fetch data
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <h2>All Students and Their Marks</h2>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Subjects and Marks</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>
                  {Object.entries(student.subjects).length > 0 ? (
                    <span className="stum">
                      {Object.entries(student.subjects).map(([subject, marks]) => (
                        <p key={subject}>
                          {subject}: {marks} 
                        </p>
                      ))}
                    </span>
                  ) : (
                    <p>No subjects available</p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AllAdmin;