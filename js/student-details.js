
const studentListSection = document.getElementById("studentListSection");
const addStudentSection = document.getElementById("addStudentSection");
/* Get Buttons */

const addStudentButton = document.getElementById("addStudentButton");
const cancelAddStudent = document.getElementById("cancelAddStudent");

/* Get Form and Table */
const addStudentForm = document.getElementById("addStudentForm");
const studentTableBody = document.getElementById("studentTableBody");
const searchStudent = document.getElementById("searchStudent");

// Load students from localStorage

let students = JSON.parse(localStorage.getItem("students")) || [
    {
        id: "ST101",
        name: "Ananya R",
        email: "ananya@example.com",
        batch: "C",
    }
];

/* Save Student Data */

function saveStudents() {

    localStorage.setItem("students", JSON.stringify(students));

}

/* Get Assignments from localStorage */

function getAssignments() {

    return JSON.parse(localStorage.getItem("assignments")) || [];

}

/* Get Assignments for One Student */

function getStudentAssignments(studentId) {

    let assignments = getAssignments();

    let studentProblems = assignments.filter(function (assignment) {

        return assignment.studentId === studentId;

    });

    return studentProblems;

}


/* Show Student List */

function showStudentList() {

    studentListSection.hidden = false;
    addStudentSection.hidden = true;

    displayStudents(students);

}


/* Show Add Student Form */

addStudentButton.addEventListener("click", function () {

    studentListSection.hidden = true;
    addStudentSection.hidden = false;

});


/* Cancel Adding Student */

cancelAddStudent.addEventListener("click", function () {

    addStudentForm.reset();

    showStudentList();

});


/* Display Students */

function displayStudents(studentArray) {

    studentTableBody.innerHTML = "";

    for (let i = 0; i < studentArray.length; i++) {

        let student = studentArray[i];

        let studentProblems = getStudentAssignments(student.id);

        let completed = 0;
        let pending = 0;

        for (let j = 0; j < studentProblems.length; j++) {

            let problem = studentProblems[j];

            if (problem.status === "Completed") {

                completed++;

            } else {

                pending++;

            }

        }


        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.batch}</td>
            <td>${completed}</td>
            <td>${pending}</td>
            <td>${student.account}</td>
        `;

        studentTableBody.appendChild(row);

    }

}


/* Add a New Student */

addStudentForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get student details

    const studentId = document.getElementById("studentId").value.trim();

    const studentName = document.getElementById("studentName").value.trim();

    const studentEmail = document.getElementById("studentEmail").value.trim();

    const studentBatch = document.getElementById("studentBatch").value.trim();


    // Check duplicate student ID

    let existingStudent = null;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id=== studentId) {

            existingStudent = students[i];

            break;

        }

    }


    if (existingStudent) {

        alert("Student ID already exists.");

        return;

    }


    // Create new student object

    const newStudent = {

        id: studentId,

        name: studentName,

        email: studentEmail,

        batch: studentBatch,

        lifelines: "3 / 3",

        account: "Active"

    };


    // Add student to array

    students.push(newStudent);


    // Save student details

    saveStudents();


    // Reset form

    addStudentForm.reset();


    alert("Student added successfully!");


    // Display updated student list

    showStudentList();

});


/* Search Students */

searchStudent.addEventListener("input", function () {

    const searchValue = searchStudent.value.toLowerCase();

    const filteredStudents = students.filter(function (student) {

        return (

            student.id.toLowerCase().includes(searchValue) ||

            student.name.toLowerCase().includes(searchValue) ||

            student.email.toLowerCase().includes(searchValue) ||

            student.batch.toLowerCase().includes(searchValue)

        );

    });


    displayStudents(filteredStudents);
});

/* Show Student List When Page Opens */

showStudentList();
