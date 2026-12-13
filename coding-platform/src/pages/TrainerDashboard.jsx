import { Link } from "react-router-dom";
function TrainerDashboard() {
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

                    <h3>Submissions</h3>

                    <h3>
                        <Link to="/notification">Requests</Link>
                    </h3>

                    <h3>Reports</h3>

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
                        <strong>Trainer Dashboard</strong>
                        <br />
                        <small>
                            Guide learning, inspire growth, and track success with SkillTrack.
                        </small>
                    </div>

                    <div className="user-chip">
                        <div className="avatar">TR</div>
                        <span>Trainer</span>
                    </div>

                </header>

                {/* Dashboard Content */}
                <section className="content">

                    {/* Page Heading */}
                    <div className="page-heading">

                        <div>
                            <h1>Welcome back, Trainer!</h1>

                            <p className="subtitle">
                                A quick overview of your students' achievements this week.
                            </p>
                        </div>

                        <button>+ Create assignment</button>

                    </div>

                    {/* Statistics Cards */}
                    <div className="stats-grid">

                        <article className="stat-card">
                            <p><b>Total students</b></p>
                            <div className="stat-value">48</div>
                            <div className="stat-foot">Total 3 batches</div>
                        </article>

                        <article className="stat-card">
                            <p><b>Completed assignments</b></p>
                            <div className="stat-value">126</div>
                            <div className="stat-foot">so far finished assignment</div>
                        </article>

                        <article className="stat-card">
                            <p><b>Pending assignments</b></p>
                            <div className="stat-value">32</div>
                            <div className="stat-foot">Needs follow-up</div>
                        </article>

                        <article className="stat-card">
                            <p><b>At-risk students</b></p>
                            <div className="stat-value">05</div>
                            <div
                                className="stat-foot"
                                style={{ color: "var(--orange)" }}
                            >
                                Check lifeline status
                            </div>
                        </article>

                    </div>

                    {/* Recent Submissions and Weekly Completion */}
                    <div className="content-grid">

                        {/* Recent Submissions */}
                        <section className="panel">

                            <div className="panel-header">
                                <h2>Recent submissions</h2>
                                <button>View all</button>
                            </div>

                            <div className="table-wrap">

                                <table>

                                    <thead>
                                        <tr>
                                            <th>Student</th>
                                            <th>Challenge</th>
                                            <th>Submitted</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        <tr>
                                            <td>Tharani G</td>
                                            <td>Two Sum</td>
                                            <td>Today, 10:30 AM</td>
                                            <td>
                                                <span className="status success">
                                                    Completed
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>Swetha M</td>
                                            <td>Valid Parentheses</td>
                                            <td>Today, 09:15 AM</td>
                                            <td>
                                                <span className="status warning">
                                                    Review
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>Priyanka M</td>
                                            <td>Reverse String</td>
                                            <td>Yesterday</td>
                                            <td>
                                                <span className="status info">
                                                    Submitted
                                                </span>
                                            </td>
                                        </tr>

                                    </tbody>

                                </table>

                            </div>

                        </section>

                        {/* Weekly Completion */}
                        <section className="panel">

                            <h2>Weekly completion</h2>

                            <div className="progress-row">
                                <span>Week 1</span>
                                <strong>86%</strong>
                            </div>

                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    style={{ width: "86%" }}
                                ></div>
                            </div>

                            <div className="progress-row">
                                <span>Week 2</span>
                                <strong>72%</strong>
                            </div>

                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    style={{ width: "72%" }}
                                ></div>
                            </div>

                            <div className="progress-row">
                                <span>Week 3</span>
                                <strong>64%</strong>
                            </div>

                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    style={{ width: "64%" }}
                                ></div>
                            </div>

                        </section>

                    </div>

                    {/* Recent Activity */}
                    <section className="panel">

                        <div className="panel-header">
                            <h2>Recent activity</h2>
                            <button>View students</button>
                        </div>

                        <div className="activity-item">

                            <span className="activity-dot"></span>

                            <div>
                                <strong>Varshini M</strong>
                                {" "}completed the Two Sum challenge
                                <br />
                                <span className="helper">
                                    Today · 10:30 AM
                                </span>
                            </div>

                        </div>

                        <div className="activity-item">

                            <span className="activity-dot"></span>

                            <div>
                                <strong>Vishnupriya V</strong>
                                {" "}submitted a deadline extension request
                                <br />
                                <span className="helper">
                                    Today · 09:45 AM
                                </span>
                            </div>

                        </div>

                    </section>

                </section>

            </main>

        </div>
    );
}

export default TrainerDashboard;
