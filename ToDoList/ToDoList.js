let input = document.getElementById("AddTask");
let list = document.querySelector(".ShowTasks ul");
let addbtn = document.getElementById("addbtn");
let TaskArray = [];
 
function AddTask()
{
    let text = input.value;
    if(text!="")
    {
        TaskArray.push(text);
        show(text);
        input.value = "";
    }
    else 
        alert("Enter the Task First!");
}
function show(task)
{
    let x = document.createElement("li");
    
    let taskText = document.createElement("span");
    taskText.innerText = task;
    
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function() {
        x.remove();
        TaskArray.splice(TaskArray.indexOf(task), 1);
    };
    
    x.appendChild(taskText);
    x.appendChild(deleteBtn);
    list.appendChild(x);
}
addbtn.onclick = AddTask;