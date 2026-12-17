
import React, { useState } from "react";
import { Link } from "react-router-dom";

// Request status type
type RequestStatus = "Pending" | "Approved" | "Rejected";

// Request interface
interface Request {
    id: number;
    studentName: string;
    studentEmail: string;
    assignmentName: string;
    dueDate: string;
    requestedDate: string;
    reason: string;
    status: RequestStatus;
}

function Notification() {

    // Sample data
    const sampleRequests: Request[] = [
        {
            id: 1,
            studentName: "Ananya R",
            studentEmail: "ananya@gmail.com",
            assignmentName: "Java Loops",
            dueDate: "01-11-2026",
            requestedDate: "04-11-2026",
            reason: "I need additional time to complete the coding tasks.",
            status: "Pending"
        },
        {
            id: 2,
            studentName: "Rahul K",
            studentEmail: "rahul@gmail.com",
            assignmentName: "JavaScript Basics",
            dueDate: "14-11-2026",
            requestedDate: "16-11-2026",
            reason: "I am facing some difficulties in completing the assignment.",
            status: "Pending"
        },
        {
            id: 3,
            studentName: "Priya S",
            studentEmail: "priya@gmail.com",
            assignmentName: "Python Functions",
            dueDate: "12-12-2026",
            requestedDate: "15-12-2026",
            reason: "I was unable to finish the assignment on time.",
            status: "Approved"
        }
    ];

    const Actions = ["All", "Pending", "Approved", "Rejected"];

    // Load requests from localStorage
    const [requests, setRequests] = useState<Request[]>(() => {

        // Check if requests are present in localStorage
        const savedRequests = localStorage.getItem("extensionRequests");

        if (savedRequests) {
            return JSON.parse(savedRequests) as Request[];
        }

        // Store sample requests if no data is available
        localStorage.setItem(
            "extensionRequests",
            JSON.stringify(sampleRequests)
        );

        return sampleRequests;
    });

    const [filter, setFilter] = useState<string>("All");

    // Accept or reject request
    function handleRequest(id: number, newStatus: RequestStatus) {

        const updatedRequests = requests.map((request) => {

            if (request.id === id) {
                return {
                    ...request,
                    status: newStatus
                };
            }

            return request;
        });

        setRequests(updatedRequests);

        localStorage.setItem(
            "extensionRequests",
            JSON.stringify(updatedRequests)
        );

        alert("Request " + newStatus + " successfully!");
    }

    // Filter requests
    const filteredRequests = requests.filter((request) => {
        return filter === "All" || request.status === filter;
    });

    // Request counts
    const totalRequests = requests.length;

    const pendingRequests = requests.filter(
        (request) => request.status === "Pending"
    ).length;

    const approvedRequests = requests.filter(
        (request) => request.status === "Approved"
    ).length;

    const rejectedRequests = requests.filter(
        (request) => request.status === "Rejected"
    ).length;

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

                {/* Topbar */}
                <header className="topbar">

                    <div>
                        <strong>Extension Requests</strong>
                        <br />
                        <small>
                            Review and manage student assignment extension requests.
                        </small>
                    </div>

                    <div className="user-chip">
                        <div className="avatar">TR</div>
                        <span>Trainer</span>
                    </div>

                </header>

                {/* Notification Content */}
                <section className="content">

                    {/* Page Heading */}
                    <div className="page-heading">

                        <div>
                            <h1>Student Requests</h1>

                            <p className="subtitle">
                                Check student requests and manage assignment deadlines.
                            </p>
                        </div>

                    </div>

                    {/* Summary Cards */}
                    <div className="notification-summary">

                        <div className="summary-card">
                            <p>Total Requests</p>
                            <h3>{totalRequests}</h3>
                        </div>

                        <div className="summary-card pending">
                            <p>Pending Requests</p>
                            <h3>{pendingRequests}</h3>
                        </div>

                        <div className="summary-card approved">
                            <p>Approved Requests</p>
                            <h3>{approvedRequests}</h3>
                        </div>

                        <div className="summary-card rejected">
                            <p>Rejected Requests</p>
                            <h3>{rejectedRequests}</h3>
                        </div>

                    </div>

                    {/* Filter Buttons */}
                    <div className="notification-filter">

                        <button
                            onClick={() => setFilter("All")}
                            className={filter === "All" ? "filter-active" : ""}
                        >
                            All
                        </button>

                        <button
                            onClick={() => setFilter("Pending")}
                            className={filter === "Pending" ? "filter-active" : ""}
                        >
                            Pending
                        </button>

                        <button
                            onClick={() => setFilter("Rejected")}
                            className={filter === "Rejected" ? "filter-active" : ""}
                        >
                            Rejected
                        </button>

                        <button
                            onClick={() => setFilter("Approved")}
                            className={filter === "Approved" ? "filter-active" : ""}
                        >
                            Approved
                        </button>

                    </div>

                    {/* Request List */}
                    <div className="request-list">

                        {filteredRequests.length === 0 ? (

                            <div className="empty-requests">
                                <h3>No requests found</h3>

                                <p>
                                    There are no {filter.toLowerCase()} requests.
                                </p>
                            </div>

                        ) : (

                            filteredRequests.map((request) => (

                                <div className="request-card" key={request.id}>

                                    {/* Student Details */}
                                    <div className="request-header">

                                        <div>
                                            <h3>{request.studentName}</h3>
                                            <p>{request.studentEmail}</p>
                                        </div>

                                        <span className={`request-status ${request.status.toLowerCase()}`}>
                                            {request.status}
                                        </span>

                                    </div>

                                    {/* Assignment Details */}
                                    <div className="request-details">

                                        <div>
                                            <label>Assignment</label>
                                            <p>{request.assignmentName}</p>
                                        </div>

                                        <div>
                                            <label>Original Due Date</label>
                                            <p>{request.dueDate}</p>
                                        </div>

                                        <div>
                                            <label>Requested Due Date</label>
                                            <p>{request.requestedDate}</p>
                                        </div>

                                    </div>

                                    {/* Reason */}
                                    <div className="request-reason">

                                        <label>Reason for Extension</label>
                                        <p>{request.reason}</p>

                                    </div>

                                    {/* Accept and Reject */}
                                    {request.status === "Pending" && (

                                        <div className="request-actions">

                                            <button
                                                className="accept-btn"
                                                onClick={() =>
                                                    handleRequest(
                                                        request.id,
                                                        "Approved"
                                                    )
                                                }
                                            >
                                                Accept
                                            </button>

                                            <button
                                                className="reject-btn"
                                                onClick={() =>
                                                    handleRequest(
                                                        request.id,
                                                        "Rejected"
                                                    )
                                                }
                                            >
                                                Reject
                                            </button>

                                        </div>

                                    )}

                                </div>

                            ))

                        )}

                    </div>

                </section>

            </main>

        </div>

    );
}

export default Notification;
