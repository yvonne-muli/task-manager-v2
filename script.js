const taskInput = document.getElementById("taskInput");
const taskBtn = document.getElementById("taskBtn");
const taskList = document.getElementById("taskList");

taskBtn.addEventListener("click", function() {
    const taskText = taskInput.value;
    const li = document.createElement("li");
    li.textContent = taskText;
    taskList.appendChild(li);

    li.addEventListener("click", function() {
      li.classList.toggle("completed");  
    
});
    taskInput.value = "";
});

