import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function StudentDetails() {

    // Load students from localStorage
    const [students, setStudents] = useState(() => {
        const savedStudents = localStorage.getItem("students");

        if (savedStudents) {
            return JSON.parse(savedStudents);
        }
        else{
            return [
                {
                    id: "ST101",
                    name: "Ananya R",
                    email: "ananya@example.com",
                    batch: "C",
                    lifelines: "3 / 3",
                    account: "Active"
                }
            ];
        }
    });

    // Manage form visibility
    const [showForm, setShowForm] = useState(false);

    // Search value
    const [searchValue, setSearchValue] = useState("");

    // Form data
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        email: "",
        batch: ""
    });

    // Save students whenever student data changes
    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students));
    }, [students]);

    // Get assignments from localStorage
    function getAssignments() {
        return JSON.parse(localStorage.getItem("assignments")) || [];
    }

    // Get assignment count for one student
    function getStudentAssignments(studentId) {
        const assignments = getAssignments();

        return assignments.filter(function (assignment) {
            return assignment.studentId === studentId;
        });
    }

    // Handle form input changes
    //when i edit the form 
    function handleInputChange(event) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    // Add student
    function handleAddStudent(event) {
        
        const existingStudent = students.find(function (student) {
            return student.id === formData.id.trim();
        });

        if (existingStudent) {
            alert("Student ID already exists.");
            return;
        }

        const newStudent = {
            id: formData.id.trim(),
            name: formData.name.trim(),
            email: formData.email.trim(),
            batch: formData.batch.trim(),
            lifelines: "3 / 3",
            account: "Active"
        };

        setStudents([...students, newStudent]);

        setFormData({
            id: "",
            name: "",
            email: "",
            batch: ""
        });

        setShowForm(false);

        alert("Student added successfully!");
    }

    // Cancel form
    function handleCancel() {
        setFormData({
            id: "",
            name: "",
            email: "",
            batch: ""
        });

        setShowForm(false);
    }

    // Search students
    const filteredStudents = students.filter(function (student) {
        return (
            student.id.toLowerCase().includes(searchValue.toLowerCase()) ||
            student.name.toLowerCase().includes(searchValue.toLowerCase()) ||
            student.email.toLowerCase().includes(searchValue.toLowerCase()) ||
            student.batch.toLowerCase().includes(searchValue.toLowerCase())
        );
    });

    return (
        <div className="app-shell">

            {/* Sidebar */}
            <div className="sidebar">
                <div className="brand">
                    Skill<span>Track</span>
                </div>

                <div className="side-label">
                    Trainer Area
                </div>

                <nav className="nav-links">

                    <h3>
                        <Link to="/dashboard">Dashboard</Link>
                    </h3>

                    <h3>
                        <Link to="/student-details">Students</Link>
                    </h3>

                    <h3>
                        <Link to="/assignment">Assignments</Link>
                    </h3>

                    <h3><Link to="/submissions">Submissions</Link></h3>

                    <h3>
                        <Link to="/notification">Requests</Link>
                    </h3>

                    

                </nav>

                <div className="sidebar-note">
                    Every great developer starts with a great mentor.
                </div>
            </div>

            {/* Main Content */}
            <main className="main-area">

                <header className="topbar">
                    <h2>Student Management</h2>

                    <div className="user-chip">
                        <div className="avatar">T</div>
                        <span>Trainer</span>
                    </div>
                </header>

                <div className="content">

                    {!showForm ? (

                        /* Student List */
                        <section id="studentListSection">

                            <div className="student-page-header">
                                <div className="student-heading">
                                    <h2>Students</h2>
                                    <p>Add the new students to our platform.</p>
                                </div>

                                <button
                                    type="button"
                                    className="button"
                                    onClick={() => setShowForm(true)}
                                >
                                    + Add Student
                                </button>
                            </div>

                            <div className="panel student-list-panel">

                                <div className="student-search">
                                    <input
                                        type="text"
                                        className="search-input"
                                        placeholder="Search by student name or ID or email..."
                                        value={searchValue}
                                        onChange={(event) =>
                                            setSearchValue(event.target.value)
                                        }
                                    />
                                </div>

                                <div className="table-wrap">
                                    <table className="student-table">

                                        <thead>
                                            <tr>
                                                <th>Student ID</th>
                                                <th>Student Name</th>
                                                <th>Email Address</th>
                                                <th>Batch</th>
                                                <th>Completed</th>
                                                <th>Pending</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {filteredStudents.map(function (student) {

                                                const assignments =
                                                    getStudentAssignments(student.id);

                                                const completed = assignments.filter(
                                                    function (assignment) {
                                                        return assignment.status === "Completed";
                                                    }
                                                ).length;

                                                const pending =
                                                    assignments.length - completed;

                                                return (
                                                    <tr key={student.id}>
                                                        <td>{student.id}</td>
                                                        <td>{student.name}</td>
                                                        <td>{student.email}</td>
                                                        <td>{student.batch}</td>
                                                        <td>{completed}</td>
                                                        <td>{pending}</td>
                                                        <td>{student.account || "Active"}</td>
                                                    </tr>
                                                );
                                            })}

                                            {filteredStudents.length === 0 && (
                                                <tr>
                                                    <td colSpan="7">
                                                        No students found.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>

                                    </table>
                                </div>

                            </div>

                        </section>

                    ) : (  //conditional rendering (condition)?"true":"false"

                        /* Add Student Form */
                        <section id="addStudentSection">

                            <div className="panel">

                                <div className="panel-header">
                                    <h2>Add New Student</h2>
                                </div>

                                <p className="form-description">
                                    Enter the student information below.
                                </p>

                                <form onSubmit={handleAddStudent}>

                                    <div className="student-form-table">
                                        <table>
                                            <tbody>

                                                <tr>
                                                    <td>
                                                        <label>Student ID</label>
                                                    </td>
                                                    <td>
                                                        <input
                                                            name="id"
                                                            value={formData.id}
                                                            onChange={handleInputChange}
                                                            placeholder="Enter student ID"
                                                            required
                                                        />
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td>
                                                        <label>Student Name</label>
                                                    </td>
                                                    <td>
                                                        <input
                                                            name="name"
                                                            value={formData.name}
                                                            onChange={handleInputChange}
                                                            placeholder="Enter student name"
                                                            required
                                                        />
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td>
                                                        <label>Email Address</label>
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="email"
                                                            name="email"
                                                            value={formData.email}
                                                            onChange={handleInputChange}
                                                            placeholder="Enter email address"
                                                            required
                                                        />
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td>
                                                        <label>Batch</label>
                                                    </td>
                                                    <td>
                                                        <input
                                                            name="batch"
                                                            value={formData.batch}
                                                            onChange={handleInputChange}
                                                            placeholder="Enter batch name"
                                                            required
                                                        />
                                                    </td>
                                                </tr>

                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="form-actions">

                                        <button type="submit" className="button">
                                            Save Student
                                        </button>

                                        <button
                                            type="button"
                                            className="button secondary-button"
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </button>

                                    </div>

                                </form>

                            </div>

                        </section>

                    )}

                </div>
            </main>
        </div>
    );
}

export default StudentDetails;
