const taskInput = document.querySelector('#input');
const list = document.querySelector('#todoLists');
const addButton = document.querySelector('#addBtn');

let toDos = [];

loadTasks();


function addTask(){
  let task = {
    text: taskInput.value.trim(),
    completed: false
  }
  if(task.text.length >0){
    toDos.push(task)
    updateTasks();
    taskInput.value = ""
      uploadTasks(task);

    console.log(toDos);
  }
};

async function updateTasks(){
  list.innerHTML = "";
  toDos.forEach((todo, todoIndex)=>{
    toDoItem = showTask(todo, todoIndex);
    list.append(toDoItem);
    
  })
  
  

}

function showTask(toDo, todoIndex){
  const toDoLi = document.createElement("li");
  toDoLi.innerText = toDo.text
  if (toDo.completed){
    toDoLi.classList.add('completed');
  }

  const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete'
    toDoLi.appendChild(delBtn);
    delBtn.addEventListener('click', async function(){  
      event.stopPropagation();
        const docId = toDos[todoIndex].id; 
       await fetch(`https://tinkr.tech/sdb/markus_namespace/markus_DB/${docId}`, {
        method: 'DELETE'
      });

    
  
  toDos.splice(todoIndex, 1);
      updateTasks();
      console.log(toDos);
    })

    toDoLi.addEventListener('click', async function(){
      toDo.completed = !toDo.completed;
      toDoLi.classList.toggle('completed');
      console.log(toDo.completed)
      await fetch(`https://tinkr.tech/sdb/markus_namespace/markus_DB/${toDos[todoIndex].id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(toDos[todoIndex])
  });
  
    await loadTasks();
    })
  return toDoLi;
};

addButton.addEventListener('click', function(){
  addTask();
});


async function uploadTasks(task){const response = await fetch('https://tinkr.tech/sdb/markus_namespace/markus_DB', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(task)
});
if (!response.ok){
   const text = await response.text();
    console.error("Upload failed:", text);
    return;
}
const data = await response.json();
console.log(data);};

async function loadTasks() {
  const response = await fetch('https://tinkr.tech/sdb/markus_namespace/markus_DB');
  const data = await response.json();
  toDos = data;

    updateTasks();
  }




;