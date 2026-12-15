let classes = [
    //Spring 2026
    {name: "HCDD 364", days: "TR", time: "9:00 AM", term: "Spring", year: 2026, labs: null, final: "5/3/2026 at 3:30 PM", grade: "A"},
    {name: "IST 210", days: "MWF", time: "12:20 PM", term: "Spring", year: 2026, labs: null, final: "5/1/2026 at 1:30 PM", grade: "B"},
    {name: "IST 220", days: "TR", time: "10:35 AM", term: "Spring", year: 2026, labs: null, final: null, grade: "A-"},
    //Summer 2026
    {name: "ENGL 202C", days: "MWF", time: "2:30 PM", term: "Summer", year: 2026, labs: null, final: null, grade: "A"},
    {name: "MATH 110", days: "TR", time: "3:00 PM", term: "Summer", year: 2026, labs: ["001 - Monday 9:00 AM", "002 - Wednesday 2:30 PM"], final: null, grade: "A-"},
    {name: "PSYCH 100", days: "MWF", time: "9:05 AM", term: "Summer", year: 2026, labs: ["001 - Tuesday 9:00 AM", "002 - Thursday 2:30 PM"], final: "8/1/2026 at 1:30 PM", grade: "A"},
    //Fall 2026
    {name: "HCDD 340", days: "MWF", time: "4:30 PM", term: "Fall", year: 2026, labs: null, final: null, grade: null}, 
    {name: "HCDD 411", days: "MWF", time: "8:00 AM", term: "Fall", year: 2026,labs: null, final: "12/14/2026 at 2:30 PM", grade: null},
    {name: "HCDD 412", days: "TR", time: "1:30 PM", term: "Fall", year: 2026,labs: null, final: "12/15/2026 at 10:30 AM", grade: null},
    {name: "HCDD 264", days: "MWF", time: "11:15 AM", term: "Fall", year: 2026,labs: null, final: null, grade: "A"},
    {name: "HCDD 364", days: "TR", time: "9:00 AM", term: "Fall", year: 2026,labs: null, final: "12/15/2026 at 3:30 PM", grade: null},
    {name: "IST 210", days: "MWF", time: "12:20 PM", term: "Fall", year: 2026,labs: null, final: "12/16/2026 at 1:30 PM", grade: null},
    {name: "IST 220", days: "TR", time: "10:35 AM", term: "Fall", year: 2026,labs: null, final: null, grade: null},
    {name: "ENGL 202C", days: "MWF", time: "2:30 PM", term: "Fall", year: 2026,labs: null, final: null, grade: null},
    {name: "MATH 110", days: "TR", time: "3:00 PM", term: "Fall", year: 2026,labs: ["001 - Monday 9:00 AM", "002 - Wednesday 2:30 PM"], final: null, grade: null},
    {name: "PSYCH 100", days: "MWF", time: "5:30 PM", term: "Fall", year: 2026,labs: ["001 - Tuesday 9:00 AM", "002 - Thursday 2:30 PM"], final: "12/14/2026 at 8:00 AM", grade: null},
    //Spring 2027
    {name: "HCDD 364", days: "TR", time: "9:00 AM", term: "Spring", year: 2027, labs: null, final: "5/3/2027 at 3:30 PM", grade: null},
    {name: "IST 210", days: "MWF", time: "12:20 PM", term: "Spring", year: 2027, labs: null, final: "5/1/2027 at 1:30 PM", grade: null},
    {name: "IST 220", days: "TR", time: "10:35 AM", term: "Spring", year: 2027, labs: null, final: null, grade: null},
    //Summer 2027
    {name: "ENGL 202C", days: "MWF", time: "2:30 PM", term: "Summer", year: 2027, labs: null, final: null, grade: null},
    {name: "MATH 110", days: "TR", time: "3:00 PM", term: "Summer", year: 2027, labs: ["001 - Monday 9:00 AM", "002 - Wednesday 2:30 PM"], final: null, grade: null},
    {name: "PSYCH 100", days: "MWF", time: "9:05 AM", term: "Summer", year: 2027, labs: ["001 - Tuesday 9:00 AM", "002 - Thursday 2:30 PM"], final: "8/1/2027 at 1:30 PM", grade: null}
];

const semesters = [
      {
        term: "Spring",
        year: 2026,
        start: "01-11-2026",
        end: "5-8-2026",
        enrollmentStart: "10-14-2025",
        enrollmentEnd: "01-18-2026"
    },
      {
        term: "Summer",
        year: 2026,
        start: "05-24-2026",
        end: "08-23-2026",
        enrollmentStart: "4-14-2025",
        enrollmentEnd: "05-30-2026"
    },
    {
        term: "Fall",
        year: 2026,
        start: "08-24-2026",
        end: "12-18-2026",
        enrollmentStart: "4-20-2026",
        enrollmentEnd: "08-30-2026"
    },
    {
        term: "Spring",
        year: 2027,
        start: "01-11-2027",
        end: "04-30-2027",
        enrollmentStart: "10-14-2026",
        enrollmentEnd: "01-18-2027"
    },
    {
        term: "Summer",
        year: 2027,
        start: "05-11-2027",
        end: "08-20-2027",
        enrollmentStart: "04-14-2027",
        enrollmentEnd: "05-18-2027"
    }
];

// Gets the date
const today = new Date();
today.setHours(0, 0, 0, 0);

const convertDate = (date) => {
    const parts = date.split("-");

    return new Date(
        Number(parts[2]),
        Number(parts[0]) - 1,
        Number(parts[1])
    );
};

// Checks what semester the date falls into
let currentSemester = null;

for(let i = 0; i < semesters.length; i++){

    const start = convertDate(semesters[i].start);
    const end = convertDate(semesters[i].end);

    if(today >= start && today <= end){
        currentSemester = semesters[i];
    }
}

//Loads enrolled courses 
let enrolledClasses = JSON.parse(localStorage.getItem("semesterEnrollments")) || [];

//Checks if course is enrolled
const isEnrolled = (course) => {

    for(let i = 0; i < enrolledClasses.length; i++){

        if(enrolledClasses[i].name === course.name &&
           enrolledClasses[i].term === course.term &&
           enrolledClasses[i].year === course.year){

            return true;
        }
    }

    return false;
};

// Gets selected semester from dropdown 
const getSelectedSemester = (term) => {

    let semesterIndex = 0;

    for(let i = 0; i < semesters.length; i++){

        if(today >= convertDate(semesters[i].start)){
            semesterIndex = i;
        }
    }

    for(let i = semesterIndex; i < semesters.length; i++){

        if(semesters[i].term.toLowerCase() === term){
            return semesters[i];
        }
    }

    return null;
};

//search for a course
const searchClass = (event) => {

    if(event){
    event.preventDefault();
    }

    const input = document.querySelector("#class-query");

    const className = input.value.trim().toLowerCase();

    const selectedTerm = getSelectedSemester(document.querySelector("#term").value);

    const list = document.querySelector("section ul");
    
    list.textContent = "";

    for (let i = 0; i < classes.length; i++) {
     
        if(selectedTerm && classes[i].name.toLowerCase().includes(className) && classes[i].term === selectedTerm.term && classes[i].year === selectedTerm.year){
            
            addAListItem(classes[i]);

        }
        
    }
};

//display and enroll in a class 
const addAListItem = (course) => {

    if (!course) {

        return;
    }

    const list = document.querySelector("section ul");
    const listItem = document.createElement("li");
    const listText = document.createElement("span");
    const listBtn = document.createElement("button");

    listBtn.addEventListener("click", () =>{
        addClass(course);
        listBtn.textContent = "Enrolled";
        listBtn.disabled = true;
    });

    listItem.appendChild(listText);
    listText.textContent = course.name;
    listItem.appendChild(listBtn);
    listBtn.textContent = "Enroll";

    if(isEnrolled(course)){
        listBtn.textContent = "Enrolled";
        listBtn.disabled = true;
    }

    listBtn.setAttribute("class", "tufte-button primary");
    list.appendChild(listItem);

}

const addClass = (course) => {

    if(!isEnrolled(course)){
        enrolledClasses.push({
            name: course.name,
            term: course.term,
            year: course.year
        });
        localStorage.setItem("semesterEnrollments", JSON.stringify(enrolledClasses));
    }

};

// Previous courses
addClass({name: "HCDD 364", term: "Spring", year: 2026});
addClass({name: "IST 210", term: "Spring", year: 2026});
addClass({name: "MATH 110", term: "Summer", year: 2026});

//Saved selected semester from the homepage
const fallLink = document.querySelector("#fall-link");
const springLink = document.querySelector("#spring-link");
const summerLink = document.querySelector("#summer-link");

if(fallLink && springLink && summerLink) {
    fallLink.addEventListener("click", () => {
    localStorage.setItem("term", "fall");
});

springLink.addEventListener("click", () => {
    localStorage.setItem("term", "spring");
});

summerLink.addEventListener("click", () => {
    localStorage.setItem("term", "summer");
});
}   

const selectedTerm = document.querySelector("#term");

const search = document.querySelector("#class-search");

if(search){
    
    search.addEventListener("submit", searchClass);
    const savedTerm = localStorage.getItem("term");

    if(savedTerm){
        selectedTerm.value = savedTerm;
    }

    selectedTerm.addEventListener("change", searchClass);
    searchClass();
}

//drop a course

const deleteAListItem = (course) => {

    if (!course) {

        return;
    }

    const list = document.querySelector("#enrolled-list");
    const listItem = document.createElement("li");
    const listText = document.createElement("span");
    const listBtn = document.createElement("button");


    listItem.appendChild(listText);
    listText.textContent = course.name;
    listItem.appendChild(listBtn);
    listBtn.textContent = "Drop Course";
    listBtn.setAttribute("class", "tufte-button primary");
    list.appendChild(listItem);


    listBtn.addEventListener("click", () => {
        
        let updateEnrolled = [];

        for(let i = 0; i < enrolledClasses.length; i++){
            if(enrolledClasses[i].name !== course.name || enrolledClasses[i].term !== course.term || enrolledClasses[i].year !== course.year){
                updateEnrolled.push(enrolledClasses[i]);
            }
        }

        enrolledClasses = updateEnrolled;

        localStorage.setItem("semesterEnrollments", JSON.stringify(enrolledClasses));

        list.removeChild(listItem);
    });
}

const enrolled = document.querySelector("#enrolled-list");

const displayDropClasses = () => {

    const selectedTerm = getSelectedSemester(document.querySelector("#term").value);

    enrolled.textContent = "";

    for(let i = 0; i < classes.length; i++){
        if(selectedTerm && isEnrolled(classes[i]) && classes[i].term === selectedTerm.term && classes[i].year === selectedTerm.year){

            deleteAListItem(classes[i]);
        }
    }
}

if(enrolled){
    displayDropClasses();
}

//swap a course
const newClass = document.querySelector("#new-class");

    const displayNewClasses = () => {

        const selectedTerm = getSelectedSemester(document.querySelector("#term").value);

        newClass.textContent = "";

        for(let i = 0; i < classes.length; i++){
             
            if(selectedTerm && classes[i].term === selectedTerm.term && classes[i].year === selectedTerm.year && !isEnrolled(classes[i])){
            const option = document.createElement("option");

            option.value = classes[i].name;
            option.textContent = classes[i].name;

            newClass.appendChild(option);

            }
        }
    }

    if(newClass){
        displayNewClasses();
    }

const swapAItem = (text) => {

    if (text.length === 0) {

        return;
    }

    const list = document.querySelector("#swap-action");
    const listItem = document.createElement("li");
    const listText = document.createElement("span");
    const listBtn = document.createElement("button");


    listItem.appendChild(listText);
    listText.textContent = text;
    listItem.appendChild(listBtn);
    listBtn.textContent = "Swap Course";
    listBtn.setAttribute("class", "tufte-button primary");
    list.appendChild(listItem);

    listBtn.addEventListener("click", () =>{

        if(newClass && !enrolledClasses.includes(newClass.value)){
            swapAClass(text, newClass.value);

            listText.textContent = newClass.value;

            const message = document.createElement("p");

            message.textContent = "Course swapped successfully!";
            
            listItem.appendChild(message);

            listBtn.textContent = "swapped";
            listBtn.disabled = true;
        }
    })
}

const swapAClass = (previousClass, newClass) => {

    const selectedTerm = getSelectedSemester(document.querySelector("#term").value);

    if(selectedTerm){

        for(let i = 0; i < enrolledClasses.length; i++){

            if (enrolledClasses[i].name === previousClass && enrolledClasses[i].term === selectedTerm.term && enrolledClasses[i].year === selectedTerm.year){
                enrolledClasses[i].name = newClass;
            }
        }

        localStorage.setItem("semesterEnrollments", JSON.stringify(enrolledClasses));
    }
}

const swap = document.querySelector("#previous-class");

const displaySwapClasses = () => {

    const selectedTerm = getSelectedSemester(document.querySelector("#term").value);
    swap.textContent = "";

    for(let i = 0; i < classes.length; i++){

        if(selectedTerm && isEnrolled(classes[i]) && classes[i].term === selectedTerm.term && classes[i].year === selectedTerm.year){
            
            const option = document.createElement("option");

            option.value = classes[i].name;
            option.textContent = classes[i].name;

            swap.appendChild(option);
        }
    }
}

if(swap){
    displaySwapClasses();
}

const swapButton = document.querySelector("#swap-button");

if(swapButton){
    swapButton.addEventListener("click", () => {

        if(swap.value && newClass.value){

            swapAClass(swap.value, newClass.value);

            document.querySelector("#swap-message").textContent =
                swap.value + " was successfully swapped with " +
                newClass.value + ".";

            displaySwapClasses();
            displayNewClasses();
        }
    });
}

// edit a course
const edit = document.querySelector("#edit-action");


const displayEditClasses = () => {

        const selectedTerm = getSelectedSemester(document.querySelector("#term").value);
        edit.textContent = "";

        for(let i = 0; i < classes.length; i++){
            
            if(selectedTerm && isEnrolled(classes[i]) && classes[i].labs !== null && classes[i].term === selectedTerm.term && classes[i].year === selectedTerm.year){

            const list = document.querySelector("#edit-action");
            const listItem = document.createElement("li");
            const listText = document.createElement("span");
            const listBtn = document.createElement("button");
            const selectedLab = document.createElement("select");

            for (let j = 0; j < classes[i].labs.length; j++) {
                
                const option = document.createElement("option");

                option.value = classes[i].labs[j];
                option.textContent = classes[i].labs[j];

                selectedLab.appendChild(option);   
            }

            const savedLab = localStorage.getItem(classes[i].name + classes[i].term + classes[i].year + "lab");

                if(savedLab){
                    selectedLab.value = savedLab;
                }

            listText.textContent = classes[i].name;
            listBtn.textContent = "Update Section";
            listBtn.setAttribute("class", "tufte-button primary");

            listItem.appendChild(listText);
            listItem.appendChild(selectedLab);
            listItem.appendChild(listBtn);
            list.appendChild(listItem);

            listBtn.addEventListener("click", () => {

            localStorage.setItem(classes[i].name + classes[i].term + classes[i].year + "lab", selectedLab.value);

            listBtn.textContent = "Saved";

            });
        }
        }
    }

if(edit){
    
    displayEditClasses();
}

//updates courses when changing semester
const term = document.querySelector("#term");

if(enrolled && term){
    term.addEventListener("change", () => {

        displayDropClasses();
        displayNewClasses();
        displaySwapClasses();
        displayEditClasses();

    });
}

//saves drop or swap or edit selection 
const dropLink = document.querySelector("#drop-link");
const swapLink = document.querySelector("#swap-link");
const editLink = document.querySelector("#edit-link");

if(dropLink && swapLink && editLink){

    dropLink.addEventListener("click", () => {
        localStorage.setItem("action", "drop");
    });

    swapLink.addEventListener("click", () => {
        localStorage.setItem("action", "swap");
    });

    editLink.addEventListener("click", () => {
        localStorage.setItem("action", "edit");
    });
}

//Displays drop/ swap/ edit when selected
const classAction = document.querySelector("#class-action");
const enrolledList = document.querySelector("#enrolled-list");
const swapAction = document.querySelector("#swap-section");
const editAction = document.querySelector("#edit-section");

if(classAction && enrolledList && swapAction && editAction){

    enrolledList.hidden = true;
    swapAction.hidden = true;
    editAction.hidden = true;

    const action = localStorage.getItem("action");

    if(action){

        classAction.value = action;

        enrolledList.hidden = action !== "drop";
        swapAction.hidden = action !== "swap";
        editAction.hidden = action !== "edit";

        localStorage.removeItem("action");
    }

    classAction.addEventListener("change", () => {

        displayDropClasses();
        displayNewClasses();
        displaySwapClasses();
        displayEditClasses();

        enrolledList.hidden = classAction.value !== "drop";
        swapAction.hidden = classAction.value !== "swap";
        editAction.hidden = classAction.value !== "edit";
    });
}

// display courses on schedule 

const schedule = document.querySelector(".schedule-panel");

if(schedule){

    const list = document.createElement("ul");

    for(let i = 0; i < classes.length; i++){

       if(currentSemester && isEnrolled(classes[i]) && classes[i].term === currentSemester.term && classes[i].year === currentSemester.year){

            const listItem = document.createElement("li");

            let courseName = document.createElement("div");
            courseName.textContent = classes[i].name;
            courseName.setAttribute("class", "schedule-course");

            let courseTime = document.createElement("div");
            courseTime.textContent = classes[i].days + " " + classes[i].time;

            listItem.appendChild(courseName);
            listItem.appendChild(courseTime);

            if(classes[i].labs !== null){

                const savedLab = localStorage.getItem(classes[i].name + classes[i].term + classes[i].year + "lab");

                if(savedLab){
                    listItem.textContent += "\nLab: " + savedLab;
                }
                else{
                    listItem.textContent += "\nLab: " + classes[i].labs[0];
                }
            }

            listItem.style.whiteSpace = "pre-line";

            list.appendChild(listItem);
        }
    }

    schedule.appendChild(list);
}

// weekly calendar on the home page
const calendar = document.querySelector(".week-calendar");

//turns "4:30 PM" into 16.5
const timeToHours = (time) => {
    const parts = time.split(" ");
    const hourMinute = parts[0].split(":");
    let hours = Number(hourMinute[0]) % 12;

    if(parts[1] === "PM"){
        hours += 12;
    }

    return hours + Number(hourMinute[1]) / 60;
};

if(calendar){

    const startHour = 8;       //top of the calendar
    const hourHeight = 36;     //matches --hour in styles.css
    const classLength = 50;    //minutes

    if(currentSemester){
        document.querySelector("#cal-term").textContent = currentSemester.term + " " + currentSemester.year + " classes";
    }
    else{
        document.querySelector("#cal-term").textContent = "No current classes";
    }

    let colorNumber = 0;

    for(let i = 0; i < classes.length; i++){

        if(currentSemester && isEnrolled(classes[i]) && classes[i].term === currentSemester.term && classes[i].year === currentSemester.year) {

            const start = timeToHours(classes[i].time);
            const days = classes[i].days.split("");
            const color = "cal-color-" + (colorNumber % 5);
            colorNumber++;

            for(let j = 0; j < days.length; j++){

                const dayColumn = calendar.querySelector('.cal-day[data-day="' + days[j] + '"]');

                if(dayColumn){
                    const block = document.createElement("div");
                    block.classList.add("cal-class", color);
                    block.style.top = ((start - startHour) * hourHeight) + "px";
                    block.style.height = (classLength / 60 * hourHeight) + "px";
                    block.textContent = classes[i].name;
                    block.title = classes[i].name + " · " + classes[i].days + " " + classes[i].time;
                    dayColumn.appendChild(block);
                }
            }
        }
    }
}

//display final exams on home page 
const finalExams = document.querySelector("#exam-list");

if(finalExams){

    for(let i = 0; i < classes.length; i++){

        if(currentSemester && isEnrolled(classes[i]) && classes[i].final && classes[i].term === currentSemester.term && classes[i].year === currentSemester.year){

            const listItem = document.createElement("li");
            const courseName = document.createElement("div");
            const examDate = document.createElement("div");

            courseName.textContent = classes[i].name;
            examDate.textContent = classes[i].final;

            courseName.setAttribute("class", "exam-course");

            listItem.appendChild(courseName);
            listItem.appendChild(examDate);

            finalExams.appendChild(listItem);
        }
    }
}

// display course grades
const finalGrades = document.querySelector("#grades-list");

if(finalGrades){

    for(let i = 0; i < classes.length; i++){

        if(isEnrolled(classes[i]) && classes[i].grade !== null){

            const listItem = document.createElement("li");

            const courseName = document.createElement("span");
            const courseGrade = document.createElement("span");

            courseName.textContent = classes[i].name;
            courseGrade.textContent = classes[i].grade;

            courseGrade.setAttribute("class", "course-grade");

            listItem.appendChild(courseName);
            listItem.appendChild(courseGrade);

            finalGrades.appendChild(listItem);
        }
    }
}

// notification bell: opens and closes the important dates panel
const notifyButton = document.querySelector("#notify-button");
const notifyPanel = document.querySelector("#notify-panel");

const setNotifyPanel = (open) => {
    notifyPanel.hidden = !open;
    notifyButton.setAttribute("aria-expanded", open);
};

if(notifyButton && notifyPanel){

    notifyButton.addEventListener("click", () => {
        setNotifyPanel(notifyPanel.hidden);
    });

    //close when clicking anywhere else on the page
    document.addEventListener("click", (event) => {
        if(!notifyPanel.hidden && !notifyPanel.contains(event.target) && !notifyButton.contains(event.target)){
            setNotifyPanel(false);
        }
    });

    //close with the Escape key
    document.addEventListener("keydown", (event) => {
        if(event.key === "Escape" && !notifyPanel.hidden){
            setNotifyPanel(false);
            notifyButton.focus();
        }
    });
}

//Grades displayed in academic records
const academicRecords = document.querySelector("#academic-records");

if(academicRecords){

    for(let i = 0; i < semesters.length; i++){

        const heading = document.createElement("h2");
        const list = document.createElement("ul");

        heading.textContent = semesters[i].term + " " + semesters[i].year;

        for(let j = 0; j < classes.length; j++){

            if(isEnrolled(classes[j]) &&
               classes[j].grade !== null &&
               classes[j].term === semesters[i].term &&
               classes[j].year === semesters[i].year){

                const listItem = document.createElement("li");
                const courseName = document.createElement("span");
                const courseGrade = document.createElement("span");

                courseName.textContent = classes[j].name;
                courseGrade.textContent = classes[j].grade;

                courseGrade.setAttribute("class", "course-grade");

                listItem.appendChild(courseName);
                listItem.appendChild(courseGrade);
                list.appendChild(listItem);
            }
        }

        if(list.children.length > 0){
            academicRecords.appendChild(heading);
            academicRecords.appendChild(list);
        }
    }
}

// Allows students to print or save their transcript
const downloadTranscript = document.querySelector("#download-transcript");

    if(downloadTranscript){
        downloadTranscript.addEventListener("click", () => {
            window.print();
    });
}

//To do list and checkbox
const tasks = [
    "Enroll in Spring 2027 courses",
    "Review financial aid information",
    "Update emergency contact information"
];

const todoList = document.querySelector("#todo-list");

if(todoList){

    for(let i = 0; i < tasks.length; i++){

        const listItem = document.createElement("li");
        const label = document.createElement("label");
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        if(localStorage.getItem("todo-" + i) === "true"){
            checkbox.checked = true;
        }

        checkbox.addEventListener("change", () => {
            localStorage.setItem("todo-" + i, checkbox.checked);
        });

        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(tasks[i]));

        listItem.appendChild(label);
        todoList.appendChild(listItem);
    }
}

// advisors button: opens and closes the advisor pop-up
const advisorButton = document.querySelector("#advisor-button");
const advisorPanel = document.querySelector("#advisor-panel");

//puts the pop-up right under the Advisors button, kept inside the screen
const placeAdvisorPanel = () => {
    const header = document.querySelector(".site-header").getBoundingClientRect();
    const button = advisorButton.getBoundingClientRect();
    const panelWidth = advisorPanel.offsetWidth;

    let left = button.left + button.width / 2 - panelWidth / 2 - header.left;
    left = Math.max(16, Math.min(left, header.width - panelWidth - 16));

    advisorPanel.style.left = left + "px";
    advisorPanel.style.right = "auto";
    advisorPanel.style.top = (button.bottom - header.top + 8) + "px";
};

const setAdvisorPanel = (open) => {
    advisorPanel.hidden = !open;
    advisorButton.setAttribute("aria-expanded", open);

    if(open){
        placeAdvisorPanel();
    }
};

if(advisorButton && advisorPanel){

    advisorButton.addEventListener("click", () => {
        setAdvisorPanel(advisorPanel.hidden);
    });

    //keep it under the button if the window changes size
    window.addEventListener("resize", () => {
        if(!advisorPanel.hidden){
            placeAdvisorPanel();
        }
    });

    //close when clicking anywhere else on the page
    document.addEventListener("click", (event) => {
        if(!advisorPanel.hidden && !advisorPanel.contains(event.target) && !advisorButton.contains(event.target)){
            setAdvisorPanel(false);
        }
    });

    //close with the Escape key
    document.addEventListener("keydown", (event) => {
        if(event.key === "Escape" && !advisorPanel.hidden){
            setAdvisorPanel(false);
            advisorButton.focus();
        }
    });
}