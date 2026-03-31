const popup = document.getElementById("popup");
const popupMessage = popup.querySelector("p");
const resultDescription = document.getElementById("resultDescription");
const closeBtn = popup.querySelector(".close");
const overlay = popup.querySelector(".overlay");
let courseCount = 1;
const courseContainer = document.getElementById("courseContainer");
const addCourseBtn = document.getElementById("addCourseBtn");

addCourseBtn.addEventListener("click", () => {
    courseCount++;

    const courseDiv = document.createElement("div");
    courseDiv.classList.add("course");

    courseDiv.innerHTML = `
    <label>Course ${courseCount}: </label>

    <select class = "grade input">
        <option value="">Select Grade</option>
        <option value="A+">A+</option>
        <option value="A">A</option>
        <option value="A-">A-</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="B-">B-</option>
        <option value="C+">C+</option>
        <option value="C">C</option>
        <option value="C-">C-</option>
        <option value="D">D</option>
        <option value="F">F</option>
    </select>
    <select class="credit input">
        <option value="">Credit Hours</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
    </select><br><br>
    `;
    courseContainer.appendChild(courseDiv);

    if(courseCount >= 20){
        popupMessage.textContent = "Maximum 20 courses allowed.";
        popup.classList.add("active");
        return;
    }
})


function calcBtn(){
    let totalPoints = 0;
    let totalCredits = 0;
    let hasError = false;

    const courses = document.querySelectorAll(".course");

    courses.forEach(course => {
        const grade = course.querySelector(".grade").value;
        const credit = parseFloat(course.querySelector(".credit").value);

        if (!grade && !credit) {
            return;
        }

        if (grade && isNaN(credit)) {
            popupMessage.textContent = "Please enter credit hours for all courses.";
            popup.classList.add("active");
            hasError = true;
            return;
        }

        if (!grade && credit) {
            popupMessage.textContent = "Please select grades for all courses.";
            popup.classList.add("active");
            hasError = true;
            return;
        }

        let points = 0;
        switch (grade) {
            case "A+":
            case "A":
                points = 4.0;
                break;
            case "A-":
                points = 3.75;
                break;
            case "B+":
                points = 3.50;
                break;
            case "B":
                points = 3.0;
                break;
            case "B-":
                points = 2.75;
                break;
            case "C+":
                points = 2.50;
                break;
            case "C":
                points = 2.0;
                break;
            case "C-":
                points = 1.75;
                break;
            case "D":
                points = 1.0;
                break;
            case "F":
                points = 0.0;
                break;
        }
        totalPoints += points * credit;
        totalCredits += credit;
    });

    if (hasError) {
        return;
    }

    if (totalCredits === 0){
        popupMessage.textContent = "Please enter at least one course with credit hours.";
        popup.classList.add("active");
        return;
    }
    const gpa = totalPoints / totalCredits;
    popupMessage.textContent = gpa.toFixed(2);
    
    if (gpa >= 3.5) {
        resultDescription.textContent = "Excellent work! Keep it up!";
    }
    else if (gpa >= 3.0) {
        resultDescription.textContent = "Good job! You can aim even higher!";
    }
    else if (gpa >= 2.0) {
        resultDescription.textContent = "Not bad, but there's room for improvement.";
    }
    else {
        resultDescription.textContent = "Don't be discouraged. Focus on improving your grades!";
    }

    popup.classList.add("active");
}

function clearInputs(){
    const courseContainer = document.getElementById("courseContainer");
    courseContainer.innerHTML = `
    <div class="course">
        <label>Course 1:</label>

        <select class="grade input">
            <option value="">Select Grade</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B">B</option>
            <option value="B-">B-</option>
            <option value="C+">C+</option>
            <option value="C">C</option>
            <option value="C-">C-</option>
            <option value="D">D</option>
            <option value="F">F</option>
        </select>

        <select class="credit input">
            <option value="">Credit Hours</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
        </select>
        <br><br>
    </div>
    `;
    courseCount = 1;
}

function closePopup() {
    popup.classList.remove("active");
}

closeBtn.addEventListener("click", closePopup);
overlay.addEventListener("click", closePopup);
