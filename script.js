function addTask() {
    const taskInput = document.getElementById("taskInput");
    const dateInput = document.getElementById("dateInput");
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;
  
    if (taskText === "") return alert("Please enter a task.");
  
    const li = document.createElement("li");
  
    const taskContent = document.createElement("span");
    taskContent.textContent = `${taskText} ${taskDate ? `(Due: ${taskDate})` : ''}`;
    li.appendChild(taskContent);
  
    const actions = document.createElement("div");
    actions.className = "actions";
  
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔️";
    completeBtn.onclick = () => {
      taskContent.classList.toggle("completed");
    };
  
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.onclick = () => {
      const newTask = prompt("Edit your task:", taskText);
      if (newTask !== null && newTask.trim() !== "") {
        taskContent.textContent = `${newTask} ${taskDate ? `(Due: ${taskDate})` : ''}`;
      }
    };
  
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.onclick = () => li.remove();
  
    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(actions);
  
    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
    dateInput.value = "";
  }