let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let message = document.getElementById("message");
let taskCount = document.getElementById("taskCount");
let taskList = document.getElementById("taskList");
let count = 0;
addBtn.addEventListener("click", function(){
    let taskText = taskInput.value;
    // Check if the input is empty
    if (taskText === ""){
        message.textContent = "Please Enter New Task";
        return;
    }
    // Create a new task item
    let li = document.createElement("li");
    let taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;
    li.appendChild(taskSpan);

    // Create the Note button and the paragraph for the note
    let noteBtn = document.createElement("button");
    noteBtn.textContent = "Note";
    li.appendChild(noteBtn);
    let noteMessage = document.createElement("p");
    li.appendChild(noteMessage);

    let noteOpened = false;
    
    noteBtn.addEventListener("click", function(){
        // Prevent opening more than one note input
        if (noteOpened) {
            return;
        }
        noteOpened = true;

        let noteInput = document.createElement("input");
        noteInput.type = "text";
        noteInput.placeholder = "Add a note";
        noteInput.value = noteMessage.textContent;
        li.appendChild(noteInput);

        let doneNoteBtn = document.createElement("button");
        doneNoteBtn.textContent = "Done";
        li.appendChild(doneNoteBtn);
        noteInput.focus();
        doneNoteBtn.addEventListener("click", function(){
            let noteText = noteInput.value;
            if (noteText === "") {
                return;
            }
            // Save the note and remove input elements
            noteMessage.textContent = noteText;
            noteInput.remove();
            doneNoteBtn.remove();
            noteOpened = false;
        });
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    count++;
    taskCount.textContent = count;
    taskInput.value = "";
    taskInput.focus();    
    message.textContent = "Task Added Successfully";

    // Delete the task and update the counter
    deleteBtn.addEventListener("click", function(){
        li.remove();
        count--;
        taskCount.textContent = count;
        message.textContent = "Task Deleted";
    });
});