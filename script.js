function addTask(){

    let task=document.getElementById("task").value;

    if(task==""){
        alert("Enter a task");
        return;
    }

    let li=document.createElement("li");

    li.innerHTML=task+" <button onclick='removeTask(this)'>Delete</button>";

    document.getElementById("list").appendChild(li);

    document.getElementById("task").value="";
}

function removeTask(btn){
    btn.parentElement.remove();
}