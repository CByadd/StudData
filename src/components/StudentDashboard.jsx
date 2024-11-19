import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useLocation } from "react-router-dom";

const StudentDashboard = () => {
  const location = useLocation();
  const { userEmail } = location.state || {}; // Destructure `userEmail` from state
  const [subjects, setSubjects] = useState({});
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudentData = async () => {
      if (!userEmail) {
        setError("No user email found. Please log in again.");
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, "Users", userEmail));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setName(userData.name);
          setSubjects(userData.subjects || {});
          setError(""); // Clear any previous errors
        } else {
          setError("No user data found for the provided email.");
        }
      } catch (error) {
        console.error("Error fetching student data:", error);
        setError("Failed to fetch student data. Please try again.");
      }
    };

    fetchStudentData();
  }, [userEmail]);

  return (
    <div>
      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <>
          <h1>Welcome, {name}</h1>
          <h2>Your Subjects and Marks</h2>
          {Object.keys(subjects).length > 0 ? (
            
            <ul className="Markcon">
              {Object.entries(subjects).map(([subject, mark]) => (
                <li key={subject}>
                  <a>{subject}:</a> <a>{mark}</a> 
                </li>
              ))}
            </ul>
          ) : (
            <p>No subjects added yet.</p>
          )}
        </>
      )}
      <div class="background">
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
   <span></span>
</div>
    </div>
  );
};

export default StudentDashboard;
