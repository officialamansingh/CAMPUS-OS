// ================= CAMPUSOS JAVASCRIPT =================

// ---------- NAVIGATION ----------

const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".content-section");
const pageTitle = document.getElementById("pageTitle");

navItems.forEach(item => {

    item.addEventListener("click", function () {

        const sectionName = this.dataset.section;

        if (!sectionName) {
            return;
        }

        // Remove active from all buttons
        navItems.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active to clicked button
        this.classList.add("active");

        // Hide all sections
        sections.forEach(section => {
            section.classList.remove("active-section");
        });

        // Show selected section
        const selectedSection = document.getElementById(sectionName);

        if (selectedSection) {
            selectedSection.classList.add("active-section");
        }

        // Change page title
        const titles = {
            dashboard: "Student Dashboard",
            attendance: "Attendance Tracker",
            study: "Study Tracker",
            expenses: "Expense Tracker",
            tasks: "Task Manager",
            timetable: "Weekly Timetable",
            goals: "Goals",
            analytics: "Analytics",
            simulator: "What-If Simulator",
            about: "About CampusOS"
        };

        if (pageTitle && titles[sectionName]) {
            pageTitle.textContent = titles[sectionName];
        }
    });
});


// ---------- DATE ----------

const currentDate = document.getElementById("currentDate");

if (currentDate) {

    const today = new Date();

    const options = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    currentDate.textContent =
        today.toLocaleDateString("en-IN", options);
}


// ---------- DARK MODE ----------

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "campusTheme",
        isDark ? "dark" : "light"
    );
});


// Load saved theme

const savedTheme = localStorage.getItem("campusTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}


// ---------- ATTENDANCE CALCULATOR ----------

const calculateAttendance =
    document.getElementById("calculateAttendance");

calculateAttendance.addEventListener("click", function () {

    const attended =
        Number(document.getElementById("attendedInput").value);

    const total =
        Number(document.getElementById("totalInput").value);

    const result =
        document.getElementById("attendanceResult");

    if (total <= 0 || attended < 0 || attended > total) {

        result.textContent =
            "Please enter valid class numbers.";

        return;
    }

    const percentage =
        (attended / total) * 100;

    result.textContent =
        "Your attendance is " +
        percentage.toFixed(2) +
        "%";
    const attendanceStat =
        document.getElementById("attendanceStat");

    if (attendanceStat) {
        attendanceStat.textContent =
            percentage.toFixed(2) + "%";
    }
});


// ---------- REQUIRED CLASSES CALCULATOR ----------

const calculateClasses =
    document.getElementById("calculateClasses");

calculateClasses.addEventListener("click", function () {

    const target =
        Number(document.getElementById("targetAttendance").value);

    const result =
        document.getElementById("requiredClassesResult");

    if (target <= 0 || target >= 100) {

        result.textContent =
            "Enter a target between 1 and 99.";

        return;
    }

    // Current college data
    const attended = 470;
    const total = 536;

    const required =
        Math.ceil(
            ((target / 100) * total - attended) /
            (1 - target / 100)
        );

    if (required <= 0) {

        result.textContent =
            "You are already above this target.";

    } else {

        result.textContent =
            "You need to attend approximately " +
            required +
            " more classes.";
    }
});


// ---------- STUDY TRACKER ----------

let studySessions =
    JSON.parse(localStorage.getItem("studySessions")) || [];

const addStudy =
    document.getElementById("addStudy");

addStudy.addEventListener("click", function () {

    const subject =
        document.getElementById("studySubject").value.trim();

    const hours =
        Number(document.getElementById("studyHours").value);

    if (subject === "" || hours <= 0) {

        alert("Please enter subject and study hours.");

        return;
    }

    studySessions.push({
        subject: subject,
        hours: hours,
        date: new
            Date().toISOString().split()
    });

    localStorage.setItem(
        "studySessions",
        JSON.stringify(studySessions)
    );

    document.getElementById("studySubject").value = "";
    document.getElementById("studyHours").value = "";

    displayStudySessions();
});


function displayStudySessions() {

    const list =
        document.getElementById("studyList");

    const totalElement =
        document.getElementById("totalStudyHours");

    list.innerHTML = "";

    if (studySessions.length === 0) {

        list.innerHTML =
            '<p class="empty-message">No study sessions added yet.</p>';

        totalElement.textContent = "0";

        return;
    }

    let totalHours = 0;

    studySessions.forEach(function (session, index) {

        totalHours += session.hours;

        const div = document.createElement("div");

        div.className = "task-item";

        div.innerHTML = `
            <div>
                <strong>${session.subject}</strong>
                <span>${session.hours} hours</span>
            </div>

            <button onclick="deleteStudy(${index})">
                Delete
            </button>
        `;

        list.appendChild(div);
    });

    totalElement.textContent =
        totalHours.toFixed(1);
    const studyStat =
        document.getElementById("studyStat");

    if (studyStat) {
        studyStat.textContent =
            totalHours.toFixed(1) + "h";
    }
}


function deleteStudy(index) {

    studySessions.splice(index, 1);

    localStorage.setItem(
        "studySessions",
        JSON.stringify(studySessions)
    );

    displayStudySessions();
}


// ---------- EXPENSE TRACKER ----------

let expenses =
    JSON.parse(localStorage.getItem("expenses")) || [];

const addExpense =
    document.getElementById("addExpense");

addExpense.addEventListener("click", function () {

    const name =
        document.getElementById("expenseName").value.trim();

    const amount =
        Number(document.getElementById("expenseAmount").value);

    if (name === "" || amount <= 0) {

        alert("Please enter valid expense details.");

        return;
    }

    expenses.push({
        name: name,
        amount: amount
    });

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    displayExpenses();
});


function displayExpenses() {

    const list =
        document.getElementById("expenseList");

    const totalElement =
        document.getElementById("totalExpenses");

    list.innerHTML = "";

    if (expenses.length === 0) {

        list.innerHTML =
            '<p class="empty-message">No expenses added yet.</p>';

        totalElement.textContent = "0";

        return;
    }

    let total = 0;

    expenses.forEach(function (expense, index) {

        total += expense.amount;

        const div = document.createElement("div");

        div.className = "task-item";

        div.innerHTML = `
            <div>
                <strong>${expense.name}</strong>
                <span>₹${expense.amount}</span>
            </div>

            <button onclick="deleteExpense(${index})">
                Delete
            </button>
        `;

        list.appendChild(div);
    });

    totalElement.textContent =
        total.toFixed(2);
    const expenseStat =
        document.getElementById("expenseStat");

    if (expenseStat) {
        expenseStat.textContent =
            "₹" + total.toFixed(2);
    }
}


function deleteExpense(index) {

    expenses.splice(index, 1);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();
}
// ---------- DYNAMIC TASK MANAGER ----------

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

let currentTaskFilter = "all";


const addTask =
    document.getElementById("addTask");

const taskNameInput =
    document.getElementById("taskName");


addTask.addEventListener("click", function () {

    const taskName =
        taskNameInput.value.trim();

    if (taskName === "") {

        alert("Please enter a task.");

        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    taskNameInput.value = "";

    displayTasks();

    updateTaskStats();

    if (typeof updateLifeScore === "function") {
        updateLifeScore();
    }

});


/* Enter key */

taskNameInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask.click();
    }

});


/* Filter buttons */

document.querySelectorAll(".task-filter")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            document
                .querySelectorAll(".task-filter")
                .forEach(function (btn) {
                    btn.classList.remove("active");
                });

            button.classList.add("active");

            currentTaskFilter =
                button.dataset.filter;

            displayTasks();

        });

    });


function displayTasks() {

    const list =
        document.getElementById("taskList");

    list.innerHTML = "";


    let filteredTasks =
        tasks.filter(function (task) {

            if (currentTaskFilter === "completed") {
                return task.completed;
            }

            if (currentTaskFilter === "pending") {
                return !task.completed;
            }

            return true;

        });


    if (filteredTasks.length === 0) {

        list.innerHTML = `
            <p class="empty-message">
                ${currentTaskFilter === "all"
                ? "No tasks added yet."
                : "No " + currentTaskFilter + " tasks."
            }
            </p>
        `;

        return;
    }


    filteredTasks.forEach(function (task) {

        const originalIndex =
            tasks.indexOf(task);

        const div =
            document.createElement("div");

        div.className =
            "dynamic-task-item" +
            (task.completed ? " completed" : "");


        div.innerHTML = `

            <div class="task-left">

                <input
                    type="checkbox"
                    class="task-check"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${originalIndex})"
                >

                <span class="task-title">
                    ${task.name}
                </span>

            </div>


            <div class="task-actions">

                <button
                    class="task-action-btn complete-task-btn"
                    onclick="toggleTask(${originalIndex})">

                    ${task.completed ? "Undo" : "Done"}

                </button>


                <button
                    class="task-action-btn delete-task-btn"
                    onclick="deleteTask(${originalIndex})">

                    Delete

                </button>

            </div>

        `;

        list.appendChild(div);

    });

}


function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();

    updateTaskStats();

    if (typeof updateLifeScore === "function") {
        updateLifeScore();
    }

}


function deleteTask(index) {

    tasks.splice(index, 1);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();

    updateTaskStats();

    if (typeof updateLifeScore === "function") {
        updateLifeScore();
    }

}


function updateTaskStats() {

    const total =
        tasks.length;

    const completed =
        tasks.filter(
            task => task.completed
        ).length;

    const pending =
        total - completed;


    document.getElementById(
        "totalTaskCount"
    ).textContent = total;


    document.getElementById(
        "completedTaskCount"
    ).textContent = completed;


    document.getElementById(
        "pendingTaskCount"
    ).textContent = pending;


    let percentage = 0;

    if (total > 0) {
        percentage =
            Math.round(
                (completed / total) * 100
            );
    }


    document.getElementById(
        "taskProgressPercent"
    ).textContent =
        percentage + "%";


    document.getElementById(
        "taskProgressText"
    ).textContent =
        percentage + "% completed";


    document.getElementById(
        "taskProgressFill"
    ).style.width =
        percentage + "%";


    /* Dashboard Task Stat */

    const taskStat =
        document.getElementById("taskStat");

    if (taskStat) {

        taskStat.textContent =
            completed + "/" + total;

    }

}


/* Initial Load */

displayTasks();

updateTaskStats();


// ---------- GOALS ----------

let goals =
    JSON.parse(localStorage.getItem("goals")) || [];

const addGoal =
    document.getElementById("addGoal");

addGoal.addEventListener("click", function () {

    const input =
        document.getElementById("goalInput");

    const text =
        input.value.trim();

    if (text === "") {

        alert("Please enter a goal.");

        return;
    }

    goals.push({
        text: text,
        completed: false
    });

    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

    input.value = "";

    displayGoals();
});


function displayGoals() {

    const list =
        document.getElementById("goalList");

    list.innerHTML = "";

    if (goals.length === 0) {

        list.innerHTML =
            '<p class="empty-message">No goals added yet.</p>';

        return;
    }

    goals.forEach(function (goal, index) {

        const div =
            document.createElement("div");

        div.className =
            goal.completed
                ? "task-item completed"
                : "task-item";

        div.innerHTML = `
            <div>
                <strong>${goal.text}</strong>
            </div>

            <div>
                <button onclick="completeGoal(${index})">
                    ${goal.completed ? "Undo" : "Complete"}
                </button>

                <button onclick="deleteGoal(${index})">
                    Delete
                </button>
            </div>
        `;

        list.appendChild(div);
    });
}


function completeGoal(index) {

    goals[index].completed =
        !goals[index].completed;

    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

    displayGoals();
}


function deleteGoal(index) {

    goals.splice(index, 1);

    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

    displayGoals();
}


// ---------- WHAT-IF SIMULATOR ----------

const runSimulator =
    document.getElementById("runSimulator");

runSimulator.addEventListener("click", function () {

    const attended =
        Number(document.getElementById("simAttended").value);

    const total =
        Number(document.getElementById("simTotal").value);

    const upcoming =
        Number(document.getElementById("simUpcoming").value);

    const result =
        document.getElementById("simulationResult");

    if (
        attended < 0 ||
        total <= 0 ||
        upcoming < 0 ||
        attended > total
    ) {

        result.textContent =
            "Please enter valid numbers.";

        return;
    }

    const futureAttended =
        attended + upcoming;

    const futureTotal =
        total + upcoming;

    const percentage =
        (futureAttended / futureTotal) * 100;

    result.textContent =
        "Predicted Attendance: " +
        percentage.toFixed(2) +
        "%";
});


// ---------- INITIAL LOAD ----------

displayStudySessions();
displayExpenses();
displayTasks();

displayGoals();
function updateLifeScore() {

    const attendance =
        Number(document.getElementById("attendanceStat").textContent.replace("%", ""));

    const study =
        Number(document.getElementById("studyStat").textContent.replace("h", ""));

    const completedTasks =
        tasks.filter(task => task.completed).length;

    const totalTasks = tasks.length;

    let taskScore = 0;

    if (totalTasks > 0) {
        taskScore = (completedTasks / totalTasks) * 100;
    }

    const studyScore =
        Math.min((study / 5) * 100, 100);

    const score =
        (attendance * 0.5) +
        (studyScore * 0.25) +
        (taskScore * 0.25);

    const lifeScore =
        document.getElementById("lifeScore");

    lifeScore.textContent =
        Math.round(score);
}

updateLifeScore();
const taskStat =
    document.getElementById("taskStat");

if (taskStat) {
    const completedTasks =
        tasks.filter(task => task.completed).length;

    taskStat.textContent =
        completedTasks + "/" + tasks.length;
}// ---------- INTERACTIVE TIMETABLE ----------

let timetableData =
    JSON.parse(localStorage.getItem("campusTimetable")) || {};

const timetableDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

const timetableTimes = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM"
];

function renderTimetable() {

    const grid =
        document.getElementById("timetableGrid");

    if (!grid) return;

    grid.innerHTML = "";

    const emptyHeader =
        document.createElement("div");

    emptyHeader.className =
        "timetable-cell timetable-header";

    emptyHeader.textContent = "Time";

    grid.appendChild(emptyHeader);

    timetableDays.forEach(day => {

        const header =
            document.createElement("div");

        header.className =
            "timetable-cell timetable-header";

        header.textContent = day;

        grid.appendChild(header);
    });

    timetableTimes.forEach(time => {

        const timeCell =
            document.createElement("div");

        timeCell.className =
            "timetable-cell timetable-time";

        timeCell.textContent = time;

        grid.appendChild(timeCell);

        timetableDays.forEach(day => {

            const cell =
                document.createElement("div");

            cell.className =
                "timetable-cell";

            const key = day + "_" + time;

            if (timetableData[key]) {

                cell.classList.add("timetable-class");

                cell.innerHTML =
                    `<div>
                        ${timetableData[key]}
                        <small>Click to remove</small>
                    </div>`;

                cell.addEventListener("click", function () {

                    if (
                        confirm(
                            "Remove " +
                            timetableData[key] +
                            " from " +
                            day +
                            " at " +
                            time +
                            "?"
                        )
                    ) {

                        delete timetableData[key];

                        localStorage.setItem(
                            "campusTimetable",
                            JSON.stringify(timetableData)
                        );

                        renderTimetable();
                    }
                });

            } else {

                cell.textContent = "—";
            }

            grid.appendChild(cell);
        });
    });
}


const addTimetableClass =
    document.getElementById("addTimetableClass");

if (addTimetableClass) {

    addTimetableClass.addEventListener(
        "click",
        function () {

            const day =
                document.getElementById(
                    "timetableDay"
                ).value;

            const time =
                document.getElementById(
                    "timetableTime"
                ).value;

            const subject =
                document.getElementById(
                    "timetableSubject"
                ).value;

            if (subject === "") {

                alert("Please select a subject.");

                return;
            }

            const key =
                day + "_" + time;

            timetableData[key] =
                subject;

            localStorage.setItem(
                "campusTimetable",
                JSON.stringify(timetableData)
            );

            renderTimetable();
        }
    );
}

renderTimetable();

