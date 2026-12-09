"use strict";
// Get Problem Details
const assignmentTitle = document.getElementById("assignmentTitle");
const instructions = document.getElementById("instructions");
const startDate = document.getElementById("startDate");
const dueDate = document.getElementById("dueDate");
const marks = document.getElementById("marks");
// either indivudual or batch wise
const assignmentTypes = document.querySelectorAll('input[name="assignmentType"]');
const individualOption = document.getElementById("individualOption");
const batchOption = document.getElementById("batchOption");
const individualSection = document.getElementById("individualSection");
const batchSection = document.getElementById("batchSection");
// Get Student Dropdown Elements
const studentDropdownButton = document.getElementById("studentDropdownButton");
const studentDropdownMenu = document.getElementById("studentDropdownMenu");
const dropdownText = document.getElementById("dropdownText");
const studentSearch = document.getElementById("studentSearch");
const studentDropdownList = document.getElementById("studentDropdownList");
const noStudents = document.getElementById("noStudents");
// Get Batch and Table Elements
const batchInputs = document.querySelectorAll('input[name="selectedBatch"]');
const batchCards = document.getElementsByClassName("batch-card");
const selectedStudentsTable = document.getElementById("selectedStudentsTable");
const selectedCount = document.getElementById("selectedCount");
// Get Form
const assignmentForm = document.getElementById("assignmentForm");
// Load Students from localStorage
let students = JSON.parse(localStorage.getItem("students") || "[]");
// Store Student Options
let studentOptions = [];
// Get Assignment Type
function getAssignmentType() {
    for (let i = 0; i < assignmentTypes.length; i++) {
        if (assignmentTypes[i].checked) {
            return assignmentTypes[i].value;
        }
    }
    return "individual";
}
//to check which batch selected either java/c/python
function getSelectedBatch() {
    for (let i = 0; i < batchInputs.length; i++) {
        if (batchInputs[i].checked) {
            return batchInputs[i].value;
        }
    }
    return "";
}
// Student Dropdown Options
function loadStudents() {
    studentDropdownList.innerHTML = "";
    studentOptions = [];
    // Get latest students from localStorage
    students = JSON.parse(localStorage.getItem("students") || "[]");
    for (let i = 0; i < students.length; i++) {
        let student = students[i];
        // Create dropdown option
        let studentOption = document.createElement("div");
        studentOption.className = "student-option";
        // Store name and email for search
        studentOption.setAttribute("data-name", student.name || "");
        studentOption.setAttribute("data-email", student.email || "");
        // Create checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "selectedStudents";
        checkbox.value = student.id;
        // Create student name
        let studentName = document.createElement("span");
        studentName.textContent = student.name;
        // Add checkbox and name
        studentOption.append(checkbox);
        studentOption.append(studentName);
        // Add option to dropdown
        studentDropdownList.append(studentOption);
        // Store dropdown option
        studentOptions.push(studentOption);
        // When checkbox is selected or unselected
        checkbox.addEventListener("change", function () {
            updateSelectedStudents();
        });
    }
    updateNoStudentsMessage();
}
// checks whether any students are visible in the dropdown
function updateNoStudentsMessage() {
    let visibleCount = 0;
    for (let i = 0; i < studentOptions.length; i++) {
        if (studentOptions[i].style.display !== "none") {
            visibleCount++;
        }
    }
    if (visibleCount === 0) {
        noStudents.classList.remove("hidden");
    }
    else {
        noStudents.classList.add("hidden");
    }
}
// Open and Close Student Dropdown
studentDropdownButton.addEventListener("click", function () {
    if (studentDropdownMenu.classList.contains("hidden")) {
        studentDropdownMenu.classList.remove("hidden");
    }
    else {
        studentDropdownMenu.classList.add("hidden");
    }
});
// Search Students
studentSearch.addEventListener("input", function () {
    let searchValue = studentSearch.value.toLowerCase();
    for (let i = 0; i < studentOptions.length; i++) {
        let studentName = studentOptions[i].getAttribute("data-name").toLowerCase();
        let studentEmail = studentOptions[i].getAttribute("data-email").toLowerCase();
        if (studentName.includes(searchValue) ||
            studentEmail.includes(searchValue)) {
            studentOptions[i].style.display = "flex";
        }
        else {
            studentOptions[i].style.display = "none";
        }
    }
    updateNoStudentsMessage();
});
// Change Between Individual and Batch Assignment
for (let i = 0; i < assignmentTypes.length; i++) {
    assignmentTypes[i].addEventListener("change", function () {
        if (getAssignmentType() === "individual") {
            individualSection.classList.remove("hidden");
            batchSection.classList.add("hidden");
            individualOption.classList.add("selected");
            batchOption.classList.remove("selected");
        }
        else {
            individualSection.classList.add("hidden");
            batchSection.classList.remove("hidden");
            individualOption.classList.remove("selected");
            batchOption.classList.add("selected");
        }
        updateSelectedStudents();
    });
}
// Batch Selection
//select the batch java/python/c
for (let i = 0; i < batchInputs.length; i++) {
    batchInputs[i].addEventListener("change", function () {
        for (let j = 0; j < batchInputs.length; j++) {
            if (batchInputs[j].checked) {
                batchCards[j].classList.add("selected");
            }
            else {
                batchCards[j].classList.remove("selected");
            }
        }
        updateSelectedStudents();
    });
}
// Get Main Batch Name
function getStudentBatchName(batch) {
    if (!batch) {
        return "";
    }
    let batchParts = batch.split("-");
    return batchParts[batchParts.length - 1].trim();
}
// Get Selected Students
//based on the batch choose the table will updated
function getSelectedStudents() {
    let selectedStudentList = [];
    let assignmentType = getAssignmentType();
    let selectedBatch = getSelectedBatch();
    for (let i = 0; i < students.length; i++) {
        let student = students[i];
        let isSelected = false;
        if (assignmentType === "individual") {
            let checkbox = studentOptions[i].querySelector('input[name="selectedStudents"]');
            if (checkbox && checkbox.checked) {
                isSelected = true;
            }
        }
        else {
            if (selectedBatch !== "" && getStudentBatchName(student.batch) === selectedBatch) {
                isSelected = true;
            }
        }
        if (isSelected) {
            selectedStudentList.push(student);
        }
    }
    return selectedStudentList;
}
// Update Selected Students Table
function updateSelectedStudents() {
    selectedStudentsTable.innerHTML = "";
    let selectedStudentList = getSelectedStudents();
    for (let i = 0; i < selectedStudentList.length; i++) {
        let student = selectedStudentList[i];
        let row = document.createElement("tr");
        let idCell = document.createElement("td");
        idCell.textContent = student.id;
        let nameCell = document.createElement("td");
        nameCell.textContent = student.name;
        let emailCell = document.createElement("td");
        emailCell.textContent = student.email;
        let batchCell = document.createElement("td");
        batchCell.textContent = student.batch;
        let actionCell = document.createElement("td");
        if (getAssignmentType() === "individual") {
            let removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "remove-student";
            removeButton.setAttribute("data-id", student.id);
            removeButton.textContent = "Remove";
            actionCell.appendChild(removeButton);
        }
        else {
            actionCell.textContent = "Batch Member";
        }
        row.append(idCell);
        row.append(nameCell);
        row.append(emailCell);
        row.append(batchCell);
        row.append(actionCell);
        selectedStudentsTable.appendChild(row);
    }
    if (selectedStudentList.length === 0) {
        let row = document.createElement("tr");
        let cell = document.createElement("td");
        cell.colSpan = 5;
        cell.className = "empty-table";
        cell.textContent = "No students selected yet.";
        row.appendChild(cell);
        selectedStudentsTable.appendChild(row);
    }
    // Update Selected Count
    let count = selectedStudentList.length;
    if (count === 0) {
        selectedCount.textContent = "No students selected";
    }
    else {
        selectedCount.textContent = count + " student(s) selected";
    }
    // Update Dropdown Text
    let individuallySelected = 0;
    for (let i = 0; i < studentOptions.length; i++) {
        let checkbox = studentOptions[i].querySelector('input[name="selectedStudents"]');
        if (checkbox && checkbox.checked) {
            individuallySelected++;
        }
    }
    if (individuallySelected === 0) {
        dropdownText.textContent = "Choose students";
    }
    else {
        dropdownText.textContent = individuallySelected + " student(s) selected";
    }
}
assignmentTitle.addEventListener("input", function () {
    updateSelectedStudents();
});
marks.addEventListener("input", function () {
    updateSelectedStudents();
});
// Keep Due Date Equal to or After Start Date
startDate.addEventListener("change", function () {
    dueDate.min = startDate.value;
});
// Remove Selected Student
selectedStudentsTable.addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-student")) {
        let studentId = event.target.getAttribute("data-id");
        for (let i = 0; i < studentOptions.length; i++) {
            let checkbox = studentOptions[i].querySelector('input[name="selectedStudents"]');
            if (checkbox && checkbox.value === studentId) {
                checkbox.checked = false;
            }
        }
        updateSelectedStudents();
    }
});
// Submit Assignment
assignmentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let assignmentType = getAssignmentType();
    let selectedStudentList = getSelectedStudents();
    if (selectedStudentList.length === 0) {
        alert("Please select at least one student.");
        return;
    }
    if (dueDate.value < startDate.value) {
        alert("Due date should be on or after the start date.");
        return;
    }
    if (Number(marks.value) <= 0) {
        alert("Maximum marks should be greater than zero.");
        return;
    }
    let assignments = JSON.parse(localStorage.getItem("assignments") || "[]");
    let createdAt = Date.now();
    for (let i = 0; i < selectedStudentList.length; i++) {
        let student = selectedStudentList[i];
        let assignment = {
            id: createdAt + i,
            studentId: student.id,
            studentName: student.name,
            studentBatch: student.batch,
            title: assignmentTitle.value.trim(),
            instructions: instructions.value.trim(),
            startDate: startDate.value,
            dueDate: dueDate.value,
            marks: Number(marks.value),
            assignmentType: assignmentType,
            status: "Assigned"
        };
        assignments.push(assignment);
    }
    localStorage.setItem("assignments", JSON.stringify(assignments));
    alert("Assignment assigned successfully!");
    assignmentForm.reset();
});
// Reset Form
assignmentForm.addEventListener("reset", function () {
    setTimeout(function () {
        individualSection.classList.remove("hidden");
        batchSection.classList.add("hidden");
        individualOption.classList.add("selected");
        batchOption.classList.remove("selected");
        studentDropdownMenu.classList.add("hidden");
        studentDropdownButton.setAttribute("aria-expanded", "false");
        studentSearch.value = "";
        for (let i = 0; i < studentOptions.length; i++) {
            studentOptions[i].style.display = "flex";
        }
        for (let i = 0; i < batchInputs.length; i++) {
            batchInputs[i].closest(".batch-card").classList.remove("selected");
        }
        dueDate.min = "";
        updateNoStudentsMessage();
        updateSelectedStudents();
    }, 0);
});
// Load Students When Page Opens
loadStudents();
updateSelectedStudents();
