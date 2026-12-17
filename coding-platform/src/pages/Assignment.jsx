import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Assignment() {

    // Form Details
    const [assignmentTitle, setAssignmentTitle] = useState("");
    const [instructions, setInstructions] = useState("");
    const [startDate, setStartDate] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [marks, setMarks] = useState("");

    // Assignment Type
    const [assignmentType, setAssignmentType] = useState("individual");

    // Students
    const [students, setStudents] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState([]);

    // Student Dropdown
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchText, setSearchText] = useState("");

    // Selected Batch
    const [selectedBatch, setSelectedBatch] = useState("");

    // Load Students from localStorage
    useEffect(() => {

        const savedStudents = JSON.parse(
            localStorage.getItem("students") || "[]"
        );

        setStudents(savedStudents);

    }, []);

    // Get Batch Name 
    //java/python/c
    function getStudentBatchName(batch) {
        return batch ? batch.trim() : "";
    }

    // Search Students
    const filteredStudents = students.filter((student) => {

        return (
            (student.name || "").toLowerCase().includes(searchText.toLowerCase()) ||
            (student.email || "").toLowerCase().includes(searchText.toLowerCase())
        );

    });

    // filter the students based on Assignment Type

    let selectedStudentList = [];

    if (assignmentType === "individual") {

        selectedStudentList = students.filter((student) =>
            selectedStudents.includes(student.id)
        );

    } else {

        selectedStudentList = students.filter((student) =>
            selectedBatch !== "" &&
            getStudentBatchName(student.batch) === selectedBatch
        );

    }

    // Select or Unselect Students in individual
    function handleStudentChange(studentId) {

        if (selectedStudents.includes(studentId)) {

            setSelectedStudents(
                selectedStudents.filter((id) => id !== studentId)
            );

        } else {

            setSelectedStudents([...selectedStudents, studentId]);

        }
    }

    // Remove Student from Selected List
    function removeStudent(studentId) {

        setSelectedStudents(
            selectedStudents.filter((id) => id !== studentId)
        );

    }

    // Reset Form
    function handleReset() {

        setAssignmentTitle("");
        setInstructions("");
        setStartDate("");
        setDueDate("");
        setMarks("");

        setAssignmentType("individual");
        setSelectedStudents([]);
        setSelectedBatch("");

        setIsDropdownOpen(false);
        setSearchText("");
    }

    // Submit Assignment
    function handleSubmit(event) {

        event.preventDefault();

        if (selectedStudentList.length === 0) {

            alert("Please select at least one student.");
            return;
        }

        if (dueDate < startDate) {

            alert("Due date should be on or after the start date.");
            return;
        }

        if (Number(marks) <= 0) {

            alert("Maximum marks should be greater than zero.");
            return;
        }

        let assignments = JSON.parse(
            localStorage.getItem("assignments") || "[]"
        );

        let createdAt = Date.now();

        for (let i = 0; i < selectedStudentList.length; i++) {

            let student = selectedStudentList[i];

            let assignment = {

                id: createdAt + i,

                studentId: student.id,
                studentName: student.name,
                studentBatch: student.batch,

                title: assignmentTitle.trim(),
                instructions: instructions.trim(),

                startDate: startDate,
                dueDate: dueDate,
                marks: Number(marks),

                assignmentType: assignmentType,
                status: "Assigned"

            };

            assignments.push(assignment);
        }

        localStorage.setItem(
            "assignments",
            JSON.stringify(assignments)
        );

        alert("Assignment assigned successfully!");

        handleReset();
    }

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

                    <h3><Link to="/submission">Submissions</Link></h3>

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
                    <div>
                       <strong>Assignment Management</strong><br/>
                       <small>Guide learning, inspire growth, and track success with SkillTrack.</small>
                    </div>
                    <div className="user-chip">
                        <div className="avatar">TR</div>
                        <span>Trainer</span>
                    </div>

                </header>

                <section className="content">
                    <div className="page-heading">

                        <div>
                            <h1>Create Assignment</h1>
                            <p className="subtitle">
                                Prepare coding assignments and assign them to your students.
                            </p>
                        </div>

                    </div>

                    {/*Form */}
                    <form onSubmit={handleSubmit}>

                        {/* Problem Details */}
                        <section className="form-card">

                            <div className="section-header">
                                <h2>Problem Details</h2>
                                <p>Enter the assignment information.</p>
                            </div>

                            <div className="form-group">

                                <label htmlFor="assignmentTitle">
                                    Assignment Title
                                </label>

                                <input
                                    type="text"
                                    id="assignmentTitle"
                                    placeholder="Enter assignment title"
                                    value={assignmentTitle}
                                    onChange={(event) =>
                                        setAssignmentTitle(event.target.value)
                                    }
                                    required
                                />

                            </div>

                            <div className="form-group">

                                <label htmlFor="instructions">
                                    Problem Description
                                </label>

                                <textarea
                                    id="instructions"
                                    rows="4"
                                    placeholder="Enter the problem description and instructions"
                                    value={instructions}
                                    onChange={(event) =>
                                        setInstructions(event.target.value)
                                    }
                                    required
                                />

                            </div>

                            <div className="form-row">

                                <div className="form-group">

                                    <label htmlFor="startDate">
                                        Start Date
                                    </label>

                                    <input
                                        type="date"
                                        id="startDate"
                                        value={startDate}
                                        onChange={(event) =>
                                            setStartDate(event.target.value)
                                        }
                                        required
                                    />

                                </div>

                                <div className="form-group">

                                    <label htmlFor="dueDate">
                                        Due Date
                                    </label>

                                    <input
                                        type="date"
                                        id="dueDate"
                                        min={startDate}
                                        value={dueDate}
                                        onChange={(event) =>
                                            setDueDate(event.target.value)
                                        }
                                        required
                                    />

                                </div>

                                <div className="form-group">

                                    <label htmlFor="marks">
                                        Maximum Marks
                                    </label>

                                    <input
                                        type="number"
                                        id="marks"
                                        placeholder="Example: 100"
                                        value={marks}
                                        onChange={(event) =>
                                            setMarks(event.target.value)
                                        }
                                        required
                                    />

                                </div>

                            </div>

                        </section>

                        {/* Assign To */}
                        <section className="form-card">

                            <div className="section-header">
                                <h2>Assign To</h2>

                                <p>
                                    Choose individual students or assign the problem to an entire batch.
                                </p>
                            </div>

                            {/* Assignment Type */}
                            <div className="assignment-type-options">

                                <label
                                    className={`option-card ${
                                        assignmentType === "individual" ? "selected" : ""
                                    }`}
                                >

                                    <input
                                        type="radio"
                                        name="assignmentType"
                                        value="individual"
                                        checked={assignmentType === "individual"}
                                        onChange={() => {
                                            setAssignmentType("individual");
                                        }}
                                    />

                                    <div>
                                        <h3>Individual Students</h3>
                                        <p>Select one or multiple students.</p>
                                    </div>

                                </label>

                                <label
                                    className={`option-card ${
                                        assignmentType === "batch" ? "selected" : ""
                                    }`}
                                >

                                    <input
                                        type="radio"
                                        name="assignmentType"
                                        value="batch"
                                        checked={assignmentType === "batch"}
                                        onChange={() => {
                                            setAssignmentType("batch");
                                        }}
                                    />

                                    <div>
                                        <h3>Entire Batch</h3>
                                        <p>Assign to all students in a batch.</p>
                                    </div>

                                </label>

                            </div>

                            {/* Individual Student Selection */}
                            {assignmentType === "individual" && (

                                <div className="selection-section individual-section">

                                    <h3>Select Students</h3>

                                    <div className="student-dropdown">

                                        <button
                                            type="button"
                                            className="dropdown-button"
                                            onClick={() =>
                                                setIsDropdownOpen(!isDropdownOpen)
                                            }
                                            
                                        >

                                            <span>
                                                {selectedStudents.length === 0
                                                    ? "Choose students"
                                                    : selectedStudents.length + " student(s) selected"}
                                            </span>

                                            <span className="dropdown-arrow">
                                                &#9662;
                                            </span>

                                        </button>

                                        {/* Student Dropdown Menu */}
                                        {isDropdownOpen && (

                                            <div className="dropdown-menu">

                                                <input
                                                    type="text"
                                                    placeholder="Search by student name or email..."
                                                    value={searchText}
                                                    onChange={(event) =>
                                                        setSearchText(event.target.value)
                                                    }
                                                />

                                                <div className="dropdown-list">

                                                    {filteredStudents.map((student) => (

                                                        <div className="student-option" key={student.id}>                                                           
                                            
                                                            <input
                                                                type="checkbox"
                                                                name="selectedStudents"
                                                                value={student.id}
                                                                checked={selectedStudents.includes(student.id)}
                                                                onChange={() =>
                                                                    handleStudentChange(student.id)
                                                                }
                                                            />

                                                            <span>
                                                                {student.name}
                                                            </span>

                                                        </div>

                                                    ))}

                                                </div>

                                                {filteredStudents.length === 0 && (

                                                    <p className="no-students">
                                                        No students found.
                                                    </p>

                                                )}

                                            </div>

                                        )}

                                    </div>

                                    <p className="selection-hint">
                                        You can select multiple students from the dropdown.
                                    </p>

                                </div>

                            )}

                            {/* Batch Selection */}
                            {assignmentType === "batch" && (

                                <div className="selection-section batch-section">

                                    <h3>Select Batch</h3>

                                    <div className="batch-options">

                                        <label
                                            className={`batch-card ${
                                                selectedBatch === "Java" ? "selected" : ""
                                            }`}
                                        >

                                            <input
                                                type="radio"
                                                name="selectedBatch"
                                                value="Java"
                                                checked={selectedBatch === "Java"}
                                                onChange={() => setSelectedBatch("Java")}
                                            />

                                            <span className="batch-card-content">
                                                <strong>Java Batch</strong>
                                                <small>Students learning Java</small>
                                            </span>

                                        </label>

                                        <label
                                            className={`batch-card ${
                                                selectedBatch === "Python" ? "selected" : ""
                                            }`}
                                        >

                                            <input
                                                type="radio"
                                                name="selectedBatch"
                                                value="Python"
                                                checked={selectedBatch === "Python"}
                                                onChange={() => setSelectedBatch("Python")}
                                            />

                                            <span className="batch-card-content">
                                                <strong>Python Batch</strong>
                                                <small>Students learning Python</small>
                                            </span>

                                        </label>

                                        <label
                                            className={`batch-card ${
                                                selectedBatch === "C" ? "selected" : ""
                                            }`}
                                        >

                                            <input
                                                type="radio"
                                                name="selectedBatch"
                                                value="C"
                                                checked={selectedBatch === "C"}
                                                onChange={() => setSelectedBatch("C")}
                                            />

                                            <span className="batch-card-content">
                                                <strong>C Batch</strong>
                                                <small>Students learning C</small>
                                            </span>

                                        </label>

                                    </div>

                                </div>

                            )}

                            {/* Selected Students Table */}
                            <div className="selected-students-section">

                                <div className="table-heading">

                                    <div>
                                        <h3>Selected Students</h3>

                                        <p>
                                            {selectedStudentList.length === 0
                                                ? "No students selected"
                                                : selectedStudentList.length + " student(s) selected"}
                                        </p>
                                    </div>

                                </div>

                                <div className="table-container">

                                    <table className="selected-students-table">

                                        <thead>
                                            <tr>
                                                <th>Student ID</th>
                                                <th>Student Name</th>
                                                <th>Email</th>
                                                <th>Batch</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {selectedStudentList.length === 0 ? (

                                                <tr>
                                                    <td colSpan="5" className="empty-table">
                                                        No students selected yet.
                                                    </td>
                                                </tr>

                                            ) : (

                                                selectedStudentList.map((student) => (

                                                    <tr key={student.id}>

                                                        <td>{student.id}</td>
                                                        <td>{student.name}</td>
                                                        <td>{student.email}</td>
                                                        <td>{student.batch}</td>

                                                        <td>

                                                            {assignmentType === "individual" ? (

                                                                <button
                                                                    type="button"
                                                                    className="remove-student"
                                                                    onClick={() =>
                                                                        removeStudent(student.id)
                                                                    }
                                                                >
                                                                    Remove
                                                                </button>

                                                            ) : (

                                                                "Batch Member"

                                                            )}

                                                        </td>

                                                    </tr>

                                                ))

                                            )}

                                        </tbody>

                                    </table>

                                </div>

                            </div>

                        </section>

                        {/* Form Actions */}
                        <div className="form-actions">

                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={handleReset}
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="btn-primary"
                            >
                                Create Assignment
                            </button>

                        </div>

                    </form>
                    
                </section>
            </main>

        </div>

    );
}

export default Assignment;
