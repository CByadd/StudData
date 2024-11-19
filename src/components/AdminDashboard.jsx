import React, { useState } from "react";
import { db } from "../firebase"; // Firebase setup
import { collection, doc, setDoc } from "firebase/firestore";

const AdminDashboard = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [subjectName, setSubjectName] = useState("");
  const [subjectMark, setSubjectMark] = useState("");
  const [message, setMessage] = useState("");

  // Add a new subject to the list
  const handleAddSubject = () => {
    if (subjectName && subjectMark) {
      setSubjects([...subjects, { name: subjectName, mark: parseInt(subjectMark) }]);
      setSubjectName("");
      setSubjectMark("");
    }
  };

  // Remove a subject from the list
  const handleRemoveSubject = (index) => {
    const updatedSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(updatedSubjects);
  };

  // Submit student data to Firestore
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setMessage("Please fill out all required fields.");
      return;
    }

    const subjectsObject = subjects.reduce((acc, subject) => {
      acc[subject.name] = subject.mark;
      return acc;
    }, {});

    try {
      // Add student to Firestore
      await setDoc(doc(collection(db, "Users"), email), {
        name,
        email,
        password, // Store plain password (not recommended in real apps)
        role: "student",
        subjects: subjectsObject,
      });
      setMessage("Student added successfully!");
      setName("");
      setEmail("");
      setPassword("");
      setSubjects([]);
    } catch (error) {
      console.error("Error adding student:", error);
      setMessage("Failed to add student. Please try again.");
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <form onSubmit={handleSubmit}>
       <div>
       <h2>Add New Student</h2>
        {message && <p style={{ color: message.includes("success") ? "green" : "red" }}>{message}</p>}
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Student Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Student Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
       </div>
        <h3 className="studmark">Subjects and Marks</h3>
        <div>
          <input
            type="text"
            placeholder="Subject Name"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Marks"
            value={subjectMark}
            onChange={(e) => setSubjectMark(e.target.value)}
          />
          <button type="button" onClick={handleAddSubject}>
            Add Subject
          </button>
        </div>
        <ul>
          {subjects.map((subject, index) => (
            <li key={index}>
              {subject.name}: {subject.mark} marks{" "}
              <button type="button" onClick={() => handleRemoveSubject(index)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <button type="submit">Add Student</button>
      </form>
      
    </div>
  );
};

export default AdminDashboard;
