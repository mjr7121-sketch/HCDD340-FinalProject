let classes = [
    {name: "HCDD 340", days: "MWF", time: "4:30 PM", term: "Fall", labs: null, finalExam: null, grade: "A"}, 
    {name: "HCDD 411", days: "MWF", time: "10:00 AM", term: "Fall", labs: null, final: "12/14/2026 at 2:30 PM", grade: "A-"},
    {name: "HCDD 412", days: "TR", time: "1:30 PM", term: "Fall", labs: null, final: "12/15/2026 at 10:30 AM", grade: "B+"},
    {name: "HCDD 264", days: "MWF", time: "11:15 AM", term: "Fall", labs: null, finalExam: null, grade: "A"},
    {name: "HCDD 364", days: "TR", time: "9:00 AM", term: "Fall", labs: null, final: "5/3/2027 at 3:30 PM", grade: "B"},
    {name: "IST 210", days: "MWF", time: "12:20 PM", term: "Fall", labs: null, final: "5/1/2027 at 1:30 PM", grade: "A"},
    {name: "IST 220", days: "TR", time: "10:35 AM", term: "Fall", labs: null, finalExam: null, grade: "B"},
    {name: "ENGL 202C", days: "MWF", time: "2:30 PM", term: "Fall", labs: null, finalExam: null, grade: "B+"},
    {name: "MATH 110", days: "TR", time: "3:00 PM", term: "Fall", labs: ["001 - Monday 9:00 AM", "002 - Wednesday 2:30 PM"], finalExam: null, grade: "C"},
    {name: "PSYCH 100", days: "MWF", time: "9:05 AM", term: "Fall", labs: ["001 - Tuesday 9:00 AM", "002 - Thursday 2:30 PM"], final: "8/1/2027 at 1:30 PM", grade: "A-"},
    {name: "HCDD 364", days: "TR", time: "9:00 AM", term: "Spring", labs: null, final: "5/3/2027 at 3:30 PM", grade: "B"},
    {name: "IST 210", days: "MWF", time: "12:20 PM", term: "Spring", labs: null, final: "5/1/2027 at 1:30 PM", grade: "A"},
    {name: "IST 220", days: "TR", time: "10:35 AM", term: "Spring", labs: null, finalExam: null, grade: "B"},
    {name: "ENGL 202C", days: "MWF", time: "2:30 PM", term: "Summer", labs: null, finalExam: null, grade: "B+"},
    {name: "MATH 110", days: "TR", time: "3:00 PM", term: "Summer", labs: ["001 - Monday 9:00 AM", "002 - Wednesday 2:30 PM"], finalExam: null, grade: "C"},
    {name: "PSYCH 100", days: "MWF", time: "9:05 AM", term: "Summer", labs: ["001 - Tuesday 9:00 AM", "002 - Thursday 2:30 PM"], final: "8/1/2027 at 1:30 PM", grade: "A-"}
];

let enrolledClasses = JSON.parse(localStorage.getItem("enrolledClasses")) || [];

//search for a course

const searchClass = (event) => {

    event.preventDefault();

    const input = document.querySelector("#class-query");

    const className = input.value.trim().toLowerCase();

    const selectedTerm = document.querySelector("#term").value;

    const list = document.querySelector("section ul");
    
    list.textContent = "";

    for (let i = 0; i < classes.length; i++) {
     
        if(classes[i].name.toLowerCase().includes(className) && classes[i].term.toLowerCase() === selectedTerm){
            
            addAListItem(classes[i].name);

        }
        
    }
};

//display and enroll in a class 

const addAListItem = (text) => {

    if (text.length === 0) {

        return;
    }

    const list = document.querySelector("section ul");
    const listItem = document.createElement("li");
    const listText = document.createElement("span");
    const listBtn = document.createElement("button");

    listBtn.addEventListener("click", () =>{
        addClass(text);
        listBtn.textContent = "Enrolled";
        listBtn.disabled = true;
    });

    listItem.appendChild(listText);
    listText.textContent = text;
    listItem.appendChild(listBtn);
    listBtn.textContent = "Enroll";

    if(enrolledClasses.includes(text)){
        listBtn.textContent = "Enrolled";
        listBtn.disabled = true;
    }

    listBtn.setAttribute("class", "tufte-button primary");
    list.appendChild(listItem);

}

const addClass = (className) => {

    if(!enrolledClasses.includes(className)){
        enrolledClasses.push(className);
        localStorage.setItem("enrolledClasses", JSON.stringify(enrolledClasses));
    }

};

const search = document.querySelector("#class-search");

if(search){
    search.addEventListener("submit", searchClass);

    const list = document.querySelector("section ul");
    list.textContent = "";

    const selectedTerm = document.querySelector("#term");
    selectedTerm.addEventListener("change", searchClass);

    for(let i = 0; i < classes.length; i++){
        
        if(classes[i].term.toLowerCase() === selectedTerm.value){
            addAListItem(classes[i].name);
        }
    }
}

//drop a course

const deleteAListItem = (text) => {

    if (text.length === 0) {

        return;
    }

    const list = document.querySelector("#enrolled-list");
    const listItem = document.createElement("li");
    const listText = document.createElement("span");
    const listBtn = document.createElement("button");


    listItem.appendChild(listText);
    listText.textContent = text;
    listItem.appendChild(listBtn);
    listBtn.textContent = "Drop Course";
    listBtn.setAttribute("class", "tufte-button primary");
    list.appendChild(listItem);


    listBtn.addEventListener("click", () => {
        
        let updateEnrolled = [];

        for(let i = 0; i < enrolledClasses.length; i++){
            if(enrolledClasses[i] !== text){
                updateEnrolled.push(enrolledClasses[i]);
            }
        }

        enrolledClasses = updateEnrolled;

        localStorage.setItem("enrolledClasses", JSON.stringify(enrolledClasses));

        list.removeChild(listItem);
    });
}

const enrolled = document.querySelector("#enrolled-list");

const displayDropClasses = () => {

    const selectedTerm = document.querySelector("#term").value;

    enrolled.textContent = "";

    for(let i = 0; i < classes.length; i++){
        if(enrolledClasses.includes(classes[i].name) && classes[i].term.toLowerCase() === selectedTerm){

            deleteAListItem(classes[i].name);
        }
    }
}

if(enrolled){
    displayDropClasses();
}

//swap a course
const newClass = document.querySelector("#new-class");

    const displayNewClasses = () => {

        const selectedTerm = document.querySelector("#term").value;

        newClass.textContent = "";

        for(let i = 0; i < classes.length; i++){
             
            if(classes[i].term.toLowerCase() === selectedTerm){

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

    if(!enrolledClasses.includes(newClass)){

        for(let i = 0; i < enrolledClasses.length; i++){

            if(enrolledClasses[i] === previousClass){
                enrolledClasses[i] = newClass;
            }
        }

        localStorage.setItem("enrolledClasses", JSON.stringify(enrolledClasses));
    }
}

const swap = document.querySelector("#previous-class");

const displaySwapClasses = () => {

    const selectedTerm = document.querySelector("#term").value;
    swap.textContent = "";

    for(let i = 0; i < classes.length; i++){

        if(enrolledClasses.includes(classes[i].name) && classes[i].term.toLowerCase() === selectedTerm){
        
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

        if(swap.value && newClass.value && !enrolledClasses.includes(newClass.value)){

            swapAClass(swap.value, newClass.value);

            document.querySelector("#swap-message").textContent =
            swap.value + " was successfully swapped with " + newClass.value + ".";

            displaySwapClasses();
            displayNewClasses();
        }
    })
}

// edit a course
const edit = document.querySelector("#edit-action");


const displayEditClasses = () => {

        const selectedTerm = document.querySelector("#term").value;
        edit.textContent = "";

        for(let i = 0; i < classes.length; i++){
            
            if(enrolledClasses.includes(classes[i].name) && classes[i].labs !== null && classes[i].term.toLowerCase() === selectedTerm){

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

            const savedLab = localStorage.getItem(classes[i].name + "lab");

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

            localStorage.setItem(classes[i].name + "lab", selectedLab.value);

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

//hides drop/ swap/ edit until option is selected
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

        if(enrolledClasses.includes(classes[i].name)){

            const listItem = document.createElement("li");

            let courseName = document.createElement("div");
            courseName.textContent = classes[i].name;
            courseName.setAttribute("class", "schedule-course");

            let courseTime = document.createElement("div");
            courseTime.textContent = classes[i].days + " " + classes[i].time;

            listItem.appendChild(courseName);
            listItem.appendChild(courseTime);

            if(classes[i].labs !== null){

                 const savedLab = localStorage.getItem(classes[i].name + "lab");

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

    const calTerm = localStorage.getItem("term") || "fall";
    document.querySelector("#cal-term").textContent =
        calTerm.charAt(0).toUpperCase() + calTerm.slice(1) + " classes";

    let colorNumber = 0;

    for(let i = 0; i < classes.length; i++){

        if(enrolledClasses.includes(classes[i].name) && classes[i].term.toLowerCase() === calTerm){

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

        if(enrolledClasses.includes(classes[i].name) && classes[i].final){

            const listItem = document.createElement("li");
            const courseName = document.createElement("div");
            const examDate = document.createElement("div");

            courseName.textContent = classes[i].name;
            examDate.textContent = classes[i].final;

            courseName.setAttribute("class", "exam-course");

            listItem.appendChild(courseName);
            listItem.appendChild(examDate);

            finalExams.appendChild(listItem);

            finalExams.appendChild(listItem);
        }
    }
}

// display course grades


const finalGrades = document.querySelector("#grades-list");

if(finalGrades){

    for(let i = 0; i < classes.length; i++){

        if(enrolledClasses.includes(classes[i].name) && classes[i].grade !== null){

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