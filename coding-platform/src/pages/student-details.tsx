
import { Component } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link } from "react-router-dom";

// Student details type
interface Student {
    id: string;
    name: string;
    email: string;
    batch: string;
    lifelines?: string;
    account?: string;
}

// Assignment details type
interface AssignmentData {
    studentId: string;
    status: string;
}

// Form data type
interface StudentFormData {
    id: string;
    name: string;
    email: string;
    batch: string;
}

// State type
interface StudentDetailsState {
    students: Student[];
    showForm: boolean;
    searchValue: string;
    formData: StudentFormData;
}
//
class StudentDetails extends Component<{}, StudentDetailsState> {

    constructor(props: {}) {
        super(props);

        // Load students from localStorage
        const savedStudents = localStorage.getItem("students");

        let initialStudents: Student[];

        if (savedStudents) {
            initialStudents = JSON.parse(savedStudents) as Student[];
        }
        else {
            initialStudents = [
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

        this.state = {
            students: initialStudents,
            showForm: false,
            searchValue: "",
            formData: {
                id: "",
                name: "",
                email: "",
                batch: ""
            }
        };
    }

    // Save students when component loads
    componentDidMount() {
        localStorage.setItem(
            "students",
            JSON.stringify(this.state.students)
        );
    }

    // Save students whenever student data changes
    componentDidUpdate(
        prevProps: Readonly<{}>,
        prevState: Readonly<StudentDetailsState>
    ) {
        if (prevState.students !== this.state.students) {
            localStorage.setItem(
                "students",
                JSON.stringify(this.state.students)
            );
        }
    }

    // Get assignments from localStorage
    getAssignments(): AssignmentData[] {
        return JSON.parse(
            localStorage.getItem("assignments") || "[]"
        ) as AssignmentData[];
    }

    // Get assignment count for one student
    getStudentAssignments(studentId: string): AssignmentData[] {
        const assignments = this.getAssignments();

        return assignments.filter(function (assignment) {
            return assignment.studentId === studentId;
        });
    }

    // Handle form input changes
    handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        this.setState({
            formData: {
                ...this.state.formData,
                [name]: value
            }
        });
    };

    // Add student
    handleAddStudent = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        const existingStudent = this.state.students.find(
            (student) => student.id === this.state.formData.id.trim()
        );

        if (existingStudent) {
            alert("Student ID already exists.");
            return;
        }

        const newStudent: Student = {
            id: this.state.formData.id.trim(),
            name: this.state.formData.name.trim(),
            email: this.state.formData.email.trim(),
            batch: this.state.formData.batch.trim(),
            lifelines: "3 / 3",
            account: "Active"
        };

        this.setState({
            students: [...this.state.students, newStudent],
            formData: {
                id: "",
                name: "",
                email: "",
                batch: ""
            },
            showForm: false
        });

        alert("Student added successfully!");
    };

    // Cancel form
    handleCancel = () => {
        this.setState({
            formData: {
                id: "",
                name: "",
                email: "",
                batch: ""
            },
            showForm: false
        });
    };

    render() {

        // Search students
        const filteredStudents = this.state.students.filter(
            (student) => {
                return (
                    student.id.toLowerCase().includes(
                        this.state.searchValue.toLowerCase()
                    ) ||
                    student.name.toLowerCase().includes(
                        this.state.searchValue.toLowerCase()
                    ) ||
                    student.email.toLowerCase().includes(
                        this.state.searchValue.toLowerCase()
                    ) ||
                    student.batch.toLowerCase().includes(
                        this.state.searchValue.toLowerCase()
                    )
                );
            }
        );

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

                        <h3>
                            <Link to="/submissions">Submissions</Link>
                        </h3>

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

                        {!this.state.showForm ? (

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
                                        onClick={() =>
                                            this.setState({ showForm: true })
                                        }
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
                                            value={this.state.searchValue}
                                            onChange={(event) =>
                                                this.setState({
                                                    searchValue: event.target.value
                                                })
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
                                                {filteredStudents.map((student) => {

                                                    const assignments =
                                                        this.getStudentAssignments(student.id);

                                                    const completed = assignments.filter(
                                                        (assignment) =>
                                                            assignment.status === "Completed"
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
                                                        <td colSpan={7}>
                                                            No students found.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>

                                        </table>
                                    </div>

                                </div>

                            </section>

                        ) : (

                            /* Add Student Form */
                            <section id="addStudentSection">

                                <div className="panel">

                                    <div className="panel-header">
                                        <h2>Add New Student</h2>
                                    </div>

                                    <p className="form-description">
                                        Enter the student information below.
                                    </p>

                                    <form onSubmit={this.handleAddStudent}>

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
                                                                value={this.state.formData.id}
                                                                onChange={this.handleInputChange}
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
                                                                value={this.state.formData.name}
                                                                onChange={this.handleInputChange}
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
                                                                value={this.state.formData.email}
                                                                onChange={this.handleInputChange}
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
                                                                value={this.state.formData.batch}
                                                                onChange={this.handleInputChange}
                                                                placeholder="Enter batch name"
                                                                required
                                                            />
                                                        </td>
                                                    </tr>

                                                </tbody>
                                            </table>
                                        </div>

                                        <div className="form-actions">

                                            <button
                                                type="submit"
                                                className="button"
                                            >
                                                Save Student
                                            </button>

                                            <button
                                                type="button"
                                                className="button secondary-button"
                                                onClick={this.handleCancel}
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
}

export default StudentDetails;
