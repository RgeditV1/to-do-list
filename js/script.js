const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');

let hora = new Date().toLocaleDateString();

const tasks = [];

function addTask() {
    if (input.value === '')
    {
        alert('Debe añadir una tarea jaja');
        return;
    }
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i] === input.value) {
            alert('La tarea ya existe');
            return;
        }
    }
    const li = document.createElement('li');
    li.innerHTML = `<input type="checkbox" id="taskCheckbox"> ${input.value} - ${hora}`;
    list.appendChild(li);
    tasks.push(input.value);
    input.value = '';
}