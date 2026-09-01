const taskInput = document.getElementById("taskInput");
const taskBtn = document.getElementById("taskBtn");
const taskList = document.getElementById("taskList");

taskBtn.addEventListener("click", function() {
    const taskText = taskInput.value;
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;
    li.appendChild(span);

    taskList.appendChild(li);


    const deleteBtn=document.createElement("button");
    deleteBtn.textContent="delete";
    li.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", function() {
        li.remove();
    })

    span.addEventListener("click", function() {
      span.classList.toggle("completed");  
    
});
    taskInput.value = "";
});

