const STORAGE_KEY = "lab7_gpa_courses_v1";

let courses = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const courseForm = document.getElementById("courseForm");
const courseNameInput = document.getElementById("courseName");
const creditHoursInput = document.getElementById("creditHours");
const gradeSelect = document.getElementById("gradeSelect");
const errorBox = document.getElementById("errorBox");

const courseBody = document.getElementById("courseBody");
const gpaValueEl = document.getElementById("gpaValue");
const totalCreditsEl = document.getElementById("totalCredits");
const totalCoursesEl = document.getElementById("totalCourses");
const resetBtn = document.getElementById("resetBtn");

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.style.display = "block";
}

function hideError() {
  errorBox.textContent = "";
  errorBox.style.display = "none";
}

function saveCourses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

function updateSummary() {
  const totalCourses = courses.length;
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const totalQualityPoints = courses.reduce(
    (sum, c) => sum + c.credits * c.gradePoint,
    0
  );

  const gpa = totalCredits > 0 ? totalQualityPoints / totalCredits : 0;

  gpaValueEl.textContent = gpa.toFixed(2);
  totalCreditsEl.textContent = totalCredits;
  totalCoursesEl.textContent = totalCourses;
}

function renderCourses() {
  courseBody.innerHTML = "";

  if (courses.length === 0) {
    courseBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; color:#94a3b8;">No courses added yet.</td>
      </tr>
    `;
    updateSummary();
    return;
  }

  courses.forEach((course, index) => {
    const qualityPoints = (course.credits * course.gradePoint).toFixed(2);
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td><strong>${course.name}</strong></td>
      <td>${course.credits}</td>
      <td><span class="badge">${course.gradePoint.toFixed(2)}</span></td>
      <td>${qualityPoints}</td>
      <td>
        <button type="button" class="btn btn-danger" data-index="${index}">Delete</button>
      </td>
    `;

    courseBody.appendChild(tr);
  });

  updateSummary();
}

courseForm.addEventListener("submit", function (event) {
  event.preventDefault();
  hideError();

  const name = courseNameInput.value.trim();
  const credits = parseInt(creditHoursInput.value, 10);
  const gradePoint = parseFloat(gradeSelect.value);

  if (!name) {
    showError("Please enter a course title.");
    courseNameInput.focus();
    return;
  }

  if (isNaN(credits) || credits < 1 || credits > 6) {
    showError("Credit hours must be between 1 and 6.");
    creditHoursInput.focus();
    return;
  }

  courses.push({
    name,
    credits,
    gradePoint
  });

  saveCourses();
  renderCourses();

  courseForm.reset();
  creditHoursInput.value = 3;
  courseNameInput.focus();
});

courseBody.addEventListener("click", function (event) {
  if (event.target.matches("button[data-index]")) {
    const idx = parseInt(event.target.getAttribute("data-index"), 10);
    courses.splice(idx, 1);
    saveCourses();
    renderCourses();
  }
});

resetBtn.addEventListener("click", function () {
  courses = [];
  saveCourses();
  renderCourses();
});

renderCourses();
