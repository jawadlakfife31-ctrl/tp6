const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const taskText = input.value;
    if (taskText !== "") {
        createTask(taskText);
        input.value = "";
    }
});
function createTask(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="task-text">${text}</span>
        <div>
            <button class="complete-btn">confirmer</button>
            <button class="delete-btn">supprimer</button>
        </div>
    `;
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });
    li.querySelector('.complete-btn').addEventListener('click', () => {
        li.querySelector('.task-text').classList.toggle('completed');
    });
    todoList.appendChild(li);
}