const taskInput = document.getElementById("taskInput");
const taskBtn = document.getElementById("taskBtn");
const taskList = document.getElementById("taskList");
const errorMsg = document.getElementById("errorMsg");
const taskCount = document.getElementById("taskCount");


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
            updatetaskCount();
        });
        
        span.addEventListener("click", function() {
            span.classList.toggle("completed");
        });

        taskInput.value = "";
        errorMsg.textContent = "";

        updatetaskCount();

}
};

function updatetaskCount () {
    const count = taskList.children.length;
    taskCount.textContent = count  +  " tasks left";
}

taskBtn.addEventListener("click", function() {
    addTask();
});


    taskInput.addEventListener("keydown", function(event) {
        if(event.key==="Enter") {
            addTask();
    }
    });
   
    

