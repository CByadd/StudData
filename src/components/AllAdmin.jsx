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
            subjects: data.subjects || {} // Handle missing subjects data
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
    <div className="admin-container">
      <h1>Admin Dashboard</h1>
      <h2>All Students and Their Marks</h2>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <div className="students-list">
          {students.map(student => (
            <div key={student.id} className="student-card">
              <div className="student-info">
                <h3>{student.name}</h3>
                {/* <p>Email: {student.email}</p> */}
              </div>

              {/* Check if the student has any subjects before displaying */}
              {Object.entries(student.subjects).length > 0 ? (
                <div className="subjects-info">
                  {Object.entries(student.subjects).map(([subject, marks]) => (
                    <div key={subject} className="subject">
                      <span className="subject-name">{subject}</span>
                      <span className="subject-div">:</span>
                      <span className="subject-marks">{marks}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No subjects available</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllAdmin;
