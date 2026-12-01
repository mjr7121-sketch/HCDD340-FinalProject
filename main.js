let classes = [
    {name: "HCDD 340", days: "MWF", time: "4:30 PM", term: "Fall"}, 
    {name: "HCDD 411", days: "MWF", time: "10:00 AM", term: "Fall"},
    {name: "HCDD 412", days: "TR", time: "1:30 PM", term: "Fall"},
    {name: "HCDD 264", days: "MWF", time: "11:15 AM", term: "Fall"},
    {name: "HCDD 364", days: "TR", time: "9:00 AM", term: "Spring"},
    {name: "IST 210", days: "MWF", time: "12:20 PM", term: "Spring"},
    {name: "IST 220", days: "TR", time: "10:35 AM", term: "Spring"},
    {name: "ENGL 202C", days: "MWF", time: "2:30 PM", term: "Summer"},
    {name: "MATH 110", days: "TR", time: "3:00 PM", term: "Summer"},
    {name: "PSYCH 100", days: "MWF", time: "9:05 AM", term: "Summer"}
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
        
        addAListItem(classes[i].name);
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

if(enrolled){
    for(let i = 0; i < enrolledClasses.length; i++){
        deleteAListItem(enrolledClasses[i]);
    }
}

//swap a course
const newClass = document.querySelector("#new-class");

    if(newClass){

        for(let i = 0; i < classes.length; i++){

            const option = document.createElement("option");

            option.value = classes[i].name;
            option.textContent = classes[i].name;

            newClass.appendChild(option);
        }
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

const swap = document.querySelector("#swap-action");

if(swap){
    for(let i = 0; i < enrolledClasses.length; i++){
        swapAItem(enrolledClasses[i]);
    }
}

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

//hides drop/ swap until option is selected
const classAction = document.querySelector("#class-action");
const enrolledList = document.querySelector("#enrolled-list");
const swapAction = document.querySelector("#swap-section");

if(classAction && enrolledList && swapAction){

    enrolledList.hidden = true;
    swapAction.hidden = true;

    const action = localStorage.getItem("action");

    if(action){

        classAction.value = action;

        enrolledList.hidden = action !== "drop";
        swapAction.hidden = action !== "swap";

        localStorage.removeItem("action");
    }

    classAction.addEventListener("change", () => {

        enrolledList.hidden = classAction.value !== "drop";
        swapAction.hidden = classAction.value !== "swap";
    });
}

// display courses on schedule 

const schedule = document.querySelector(".schedule-panel");

if(schedule){

    const list = document.createElement("ul");

    for(let i = 0; i < classes.length; i++){

        if(enrolledClasses.includes(classes[i].name)){

            const listItem = document.createElement("li");

            listItem.textContent = classes[i].name + "\n" + classes[i].days + " " +  classes[i].time;

            listItem.style.whiteSpace = "pre-line";

            list.appendChild(listItem);
        }
    }

    schedule.appendChild(list);
}