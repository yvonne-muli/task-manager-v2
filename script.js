const taskInput = document.getElementById("taskInput");
const taskBtn = document.getElementById("taskBtn");
const taskList = document.getElementById("taskList");
const errorMsg = document.getElementById("errorMsg");


function addTask () {
     const taskText=taskInput.value;
    const li=document.createElement("li");

    if(taskText.trim()==="") {
        errorMsg.textContent ="Please fill this field!";
    }
    else {
        const span = document.createElement("span");
        span.textContent = taskText;
        li.appendChild(span);
        taskList.appendChild(li);

        const deleteBtn=document.createElement("button");
        deleteBtn.textContent = "delete";
        li.appendChild(deleteBtn);

        deleteBtn.addEventListener("click", function() {
            li.remove ();
        });
        
        span.addEventListener("click", function() {
            span.classList.toggle("completed");
        });

        taskInput.value = "";
        errorMsg.textContent = "";


}
};


taskBtn.addEventListener("click", function() {
    addTask();
});


    taskInput.addEventListener("keydown", function(event) {
        if(event.key==="Enter") {
            addTask();
    }
    });
   
    

