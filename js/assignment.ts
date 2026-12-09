// Get Problem Details
const assignmentTitle: any = document.getElementById("assignmentTitle");
const instructions: any = document.getElementById("instructions");
const startDate: any = document.getElementById("startDate");
const dueDate: any = document.getElementById("dueDate");
const marks: any = document.getElementById("marks");

// either indivudual or batch wise
const assignmentTypes: any = document.querySelectorAll('input[name="assignmentType"]');

const individualOption: any = document.getElementById("individualOption");
const batchOption: any = document.getElementById("batchOption");

const individualSection: any = document.getElementById("individualSection");
const batchSection: any = document.getElementById("batchSection");


// Get Student Dropdown Elements
const studentDropdownButton: any = document.getElementById("studentDropdownButton");
const studentDropdownMenu: any = document.getElementById("studentDropdownMenu");
const dropdownText: any = document.getElementById("dropdownText");

const studentSearch: any = document.getElementById("studentSearch");
const studentDropdownList: any = document.getElementById("studentDropdownList");
const noStudents: any = document.getElementById("noStudents");


// Get Batch and Table Elements
const batchInputs: any = document.querySelectorAll('input[name="selectedBatch"]');
const batchCards = document.getElementsByClassName("batch-card");
const selectedStudentsTable: any = document.getElementById("selectedStudentsTable");
const selectedCount: any = document.getElementById("selectedCount");

// Get Form
const assignmentForm: any = document.getElementById("assignmentForm");


// Load Students from localStorage
let students: any[] = JSON.parse(localStorage.getItem("students") || "[]");


// Store Student Options
let studentOptions: any[] = [];


// Get Assignment Type
function getAssignmentType(): string {

    for (let i = 0; i < assignmentTypes.length; i++) {

        if (assignmentTypes[i].checked) {
            return assignmentTypes[i].value;
        }

    }

    return "individual";

}
//to check which batch selected either java/c/python
function getSelectedBatch(): string {

    for (let i = 0; i < batchInputs.length; i++) {

        if (batchInputs[i].checked) {
            return batchInputs[i].value;
        }

    }

    return "";

}
// Student Dropdown Options
function loadStudents(): void {

    studentDropdownList.innerHTML = "";
    studentOptions = [];

    // Get latest students from localStorage
    students = JSON.parse(localStorage.getItem("students") || "[]");

    for (let i = 0; i < students.length; i++) {

        let student: any = students[i];

        // Create dropdown option
        let studentOption: any = document.createElement("div");
        studentOption.className = "student-option";

        // Store name and email for search
        studentOption.setAttribute("data-name", student.name || "");
        studentOption.setAttribute("data-email", student.email || "");

        // Create checkbox
        let checkbox: any = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "selectedStudents";
        checkbox.value = student.id;

        // Create student name
        let studentName: any = document.createElement("span");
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

function updateNoStudentsMessage(): void {

    let visibleCount: number = 0;

    for (let i = 0; i < studentOptions.length; i++) {

        if (studentOptions[i].style.display !== "none") {
            visibleCount++;
        }

    }

    if (visibleCount === 0) {
        noStudents.classList.remove("hidden");
    } else {
        noStudents.classList.add("hidden");
    }

}


// Open and Close Student Dropdown

studentDropdownButton.addEventListener("click", function () {

    if (studentDropdownMenu.classList.contains("hidden")) {

        studentDropdownMenu.classList.remove("hidden");

    } else {

        studentDropdownMenu.classList.add("hidden");

    }

});

// Search Students

studentSearch.addEventListener("input", function () {

    let searchValue: string = studentSearch.value.toLowerCase();

    for (let i = 0; i < studentOptions.length; i++) {

        let studentName: string =
            studentOptions[i].getAttribute("data-name").toLowerCase();

        let studentEmail: string =
            studentOptions[i].getAttribute("data-email").toLowerCase();

        if (
            studentName.includes(searchValue) ||
            studentEmail.includes(searchValue)
        ) {

            studentOptions[i].style.display = "flex";

        } else {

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

        } else {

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

function getStudentBatchName(batch: any): string {

    if (!batch) {
        return "";
    }

    let batchParts: string[] = batch.split("-");

    return batchParts[batchParts.length - 1].trim();

}


// Get Selected Students
//based on the batch choose the table will updated
function getSelectedStudents(): any[] {

    let selectedStudentList: any[] = [];

    let assignmentType: string = getAssignmentType();
    let selectedBatch: string = getSelectedBatch();

    for (let i = 0; i < students.length; i++) {

        let student: any = students[i];
        let isSelected: boolean = false;

        if (assignmentType === "individual") {

            let checkbox: any = studentOptions[i].querySelector(
                'input[name="selectedStudents"]'
            );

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

function updateSelectedStudents(): void {

    selectedStudentsTable.innerHTML = "";

    let selectedStudentList: any[] = getSelectedStudents();

    for (let i = 0; i < selectedStudentList.length; i++) {

        let student: any = selectedStudentList[i];

        let row: any = document.createElement("tr");

        let idCell: any = document.createElement("td");
        idCell.textContent = student.id;

        let nameCell: any = document.createElement("td");
        nameCell.textContent = student.name;

        let emailCell: any = document.createElement("td");
        emailCell.textContent = student.email;

        let batchCell: any = document.createElement("td");
        batchCell.textContent = student.batch;

        let actionCell: any = document.createElement("td");

        if (getAssignmentType() === "individual") {

            let removeButton: any = document.createElement("button");

            removeButton.type = "button";
            removeButton.className = "remove-student";
            removeButton.setAttribute("data-id", student.id);
            removeButton.textContent = "Remove";

            actionCell.appendChild(removeButton);

        } else {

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

        let row: any = document.createElement("tr");

        let cell: any = document.createElement("td");
        cell.colSpan = 5;
        cell.className = "empty-table";
        cell.textContent = "No students selected yet.";

        row.appendChild(cell);
        selectedStudentsTable.appendChild(row);

    }


    // Update Selected Count

    let count: number = selectedStudentList.length;

    if (count === 0) {
        selectedCount.textContent = "No students selected";
    } else {
        selectedCount.textContent = count + " student(s) selected";
    }


    // Update Dropdown Text

    let individuallySelected: number = 0;

    for (let i = 0; i < studentOptions.length; i++) {

        let checkbox: any = studentOptions[i].querySelector(
            'input[name="selectedStudents"]'
        );

        if (checkbox && checkbox.checked) {
            individuallySelected++;
        }

    }

    if (individuallySelected === 0) {
        dropdownText.textContent = "Choose students";
    } else {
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

selectedStudentsTable.addEventListener("click", function (event: any) {

    if (event.target.classList.contains("remove-student")) {

        let studentId: string = event.target.getAttribute("data-id");

        for (let i = 0; i < studentOptions.length; i++) {

            let checkbox: any = studentOptions[i].querySelector(
                'input[name="selectedStudents"]'
            );

            if (checkbox && checkbox.value === studentId) {
                checkbox.checked = false;
            }

        }

        updateSelectedStudents();

    }

});


// Submit Assignment

assignmentForm.addEventListener("submit", function (event: any) {

    event.preventDefault();

    let assignmentType: string = getAssignmentType();

    let selectedStudentList: any[] = getSelectedStudents();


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


    let assignments: any[] = JSON.parse(localStorage.getItem("assignments") || "[]");

    let createdAt: number = Date.now();


    for (let i = 0; i < selectedStudentList.length; i++) {

        let student: any = selectedStudentList[i];

        let assignment: any = {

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