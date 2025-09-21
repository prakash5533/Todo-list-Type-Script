


const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addBtn = document.getElementById("add-btn");
const markAllBtn = document.getElementById("mark-all-btn");
const clearCompletedBtn = document.getElementById("clear-completed-btn");
const taskCounter = document.getElementById("task-counter");
// Load tasks when page loads
window.addEventListener('DOMContentLoaded', () => {
    displayTask();
});
// Add task when Add button is clicked
addBtn.addEventListener('click', addTask);
// Add task when Enter key is pressed
inputBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});
function addTask() {
    if (inputBox.value.trim() === '') {
        alert("Please enter a task!");
    }
    else {
        const li = document.createElement("li");
        // Task text
        const spanText = document.createElement('span');
        spanText.textContent = inputBox.value;
        spanText.className = 'task-text';
        li.appendChild(spanText);
        // Add the 'adding' class for the fade-in animation
        li.classList.add('adding');
        // Edit button on the right (closer to delete button)
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.className = 'edit-btn';
        li.appendChild(editBtn);
        // Delete button on the right
        const deleteSpan = document.createElement("span");
        deleteSpan.innerHTML = "×";
        deleteSpan.className = 'delete-btn';
        li.appendChild(deleteSpan);
        listContainer.appendChild(li);
    }
    inputBox.value = "";
    inputBox.focus();
    saveData();
    updateCounter();
}
listContainer.addEventListener("click", (e) => {
    const target = e.target;
    const listItem = target.closest('li');
    if (!listItem)
        return;
    if (target.tagName === "LI" || target.classList.contains('task-text')) {
        listItem.classList.toggle("checked");
        saveData();
        updateCounter();
    }
    else if (target.classList.contains('delete-btn')) {
        listItem.classList.add('deleting');
        listItem.addEventListener('animationend', () => {
            listItem.remove();
            saveData();
            updateCounter();
        }, { once: true });
    }
    else if (target.classList.contains('edit-btn')) {
        const textSpan = listItem.querySelector('.task-text');
        const oldText = textSpan.textContent || '';
        const input = document.createElement('input');
        input.type = 'text';
        input.value = oldText;
        input.style.width = '100%';
        input.style.padding = '8px';
        input.style.border = '1px solid #ddd';
        input.style.borderRadius = '4px';
        listItem.replaceChild(input, textSpan);
        input.focus();
        input.addEventListener('blur', () => {
            textSpan.textContent = input.value;
            listItem.replaceChild(textSpan, input);
            saveData();
        });
        input.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter') {
                input.blur();
            }
        });
    }
}, false);
function saveData() {
    const tasks = [];
    listContainer.querySelectorAll('li').forEach(li => {
        tasks.push({
            text: li.querySelector('.task-text').textContent || '',
            completed: li.classList.contains('checked')
        });
    });
    localStorage.setItem("todoData", JSON.stringify(tasks));
}
function displayTask() {
    const data = localStorage.getItem("todoData");
    if (data) {
        const tasks = JSON.parse(data);
        tasks.forEach(task => {
            const li = document.createElement("li");
            // Task text
            const spanText = document.createElement('span');
            spanText.textContent = task.text;
            spanText.className = 'task-text';
            li.appendChild(spanText);
            // Edit button
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'edit-btn';
            li.appendChild(editBtn);
            // Delete button
            const deleteSpan = document.createElement("span");
            deleteSpan.innerHTML = "×";
            deleteSpan.className = 'delete-btn';
            li.appendChild(deleteSpan);
            if (task.completed) {
                li.classList.add("checked");
            }
            listContainer.appendChild(li);
        });
    }
    updateCounter();
}
function updateCounter() {
    const total = listContainer.querySelectorAll('li').length;
    const completed = listContainer.querySelectorAll('li.checked').length;
    const remaining = total - completed;
    taskCounter.textContent = `Total: ${total}\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0Completed: ${completed}\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0Remaining: ${remaining}`;
}
markAllBtn.onclick = () => {
    listContainer.querySelectorAll('li').forEach(li => {
        li.classList.add('checked');
    });
    saveData();
    updateCounter();
};
clearCompletedBtn.onclick = () => {
    listContainer.querySelectorAll('li.checked').forEach(li => {
        li.classList.add('deleting');
        li.addEventListener('animationend', () => {
            li.remove();
            saveData();
            updateCounter();
        }, { once: true });
    });
};



// vanta background

VANTA.BIRDS({
      el: "#vanta-bg",
      mouseControls: true,
      touchControls: true,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      backgroundAlpha: 0.0
    });


















