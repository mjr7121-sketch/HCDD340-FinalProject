let classes = ["HCDD 340", "HCDD 411"];

let enrolledClasses = JSON.parse(localStorage.getItem("enrolledClasses")) || [];

//search for a course

const searchClass = (event) => {

    event.preventDefault();

    const input = document.querySelector("#class-query");

    const className = input.value;

    const list =document.querySelector("section ul");
    list.textContent = "";

    if(className.length === 0){
        return;
    }
    
    for (let i = 0; i < classes.length; i++) {
     
        if(classes[i].includes(className)){
            
            addAListItem(classes[i]);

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

//hides drop/ swap until option is selected
const classAction = document.querySelector("#class-action");
const enrolledList = document.querySelector("#enrolled-list");
const swapAction = document.querySelector("#swap-action");

if(classAction && enrolledList && swapAction){

    enrolledList.hidden = true;
    swapAction.hidden = true;

    classAction.addEventListener("change", () => {

        enrolledList.hidden = classAction.value !== "drop";
        swapAction.hidden = classAction.value !== "swap";
    });
}