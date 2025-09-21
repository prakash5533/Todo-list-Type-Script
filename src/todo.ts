// TypeScript code for the todo list
const inputBox = document.getElementById("input-box") as HTMLInputElement;
const listContainer = document.getElementById("list-container") as HTMLUListElement;
const addBtn = document.getElementById("add-btn") as HTMLButtonElement;
const markAllBtn = document.getElementById("mark-all-btn") as HTMLButtonElement;
const clearCompletedBtn = document.getElementById("clear-completed-btn") as HTMLButtonElement;
const taskCounter = document.getElementById("task-counter") as HTMLDivElement;

// Define Task interface for TypeScript
interface Task {
  text: string;
  completed: boolean;
}

// Load tasks when page loads
window.addEventListener('DOMContentLoaded', () => {
  displayTask();
});

// Add task when Add button is clicked
addBtn.addEventListener('click', addTask);

// Add task when Enter key is pressed
inputBox.addEventListener('keypress', (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    addTask();
  }
});

function addTask(): void {
  if (inputBox.value.trim() === '') {
    alert("Please enter a task!");
  } else {
    const li: HTMLLIElement = document.createElement("li");
    
    // Task text
    const spanText: HTMLSpanElement = document.createElement('span');
    spanText.textContent = inputBox.value;
    spanText.className = 'task-text';
    li.appendChild(spanText);

    // Add the 'adding' class for the fade-in animation
    li.classList.add('adding');

    // Edit button on the right (closer to delete button)
    const editBtn: HTMLButtonElement = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    li.appendChild(editBtn);

    // Delete button on the right
    const deleteSpan: HTMLSpanElement = document.createElement("span");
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

listContainer.addEventListener("click", (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  const listItem = target.closest('li') as HTMLLIElement;

  if (!listItem) return;

  if (target.tagName === "LI" || target.classList.contains('task-text')) {
    listItem.classList.toggle("checked");
    saveData();
    updateCounter();
  } else if (target.classList.contains('delete-btn')) {
    listItem.classList.add('deleting');
    listItem.addEventListener('animationend', () => {
      listItem.remove();
      saveData();
      updateCounter();
    }, { once: true });
  } else if (target.classList.contains('edit-btn')) {
    const textSpan = listItem.querySelector('.task-text') as HTMLSpanElement;
    const oldText = textSpan.textContent || '';
    const input = document.createElement('input') as HTMLInputElement;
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
    
    input.addEventListener('keydown', (ev: KeyboardEvent) => {
      if (ev.key === 'Enter') {
        input.blur();
      }
    });
  }
}, false);

function saveData(): void {
  const tasks: Task[] = [];
  listContainer.querySelectorAll('li').forEach(li => {
    tasks.push({
      text: (li.querySelector('.task-text') as HTMLSpanElement).textContent || '',
      completed: li.classList.contains('checked')
    });
  });
  localStorage.setItem("todoData", JSON.stringify(tasks));
}

function displayTask(): void {
  const data = localStorage.getItem("todoData");
  if (data) {
    const tasks: Task[] = JSON.parse(data);
    tasks.forEach(task => {
      const li: HTMLLIElement = document.createElement("li");
      
      // Task text
      const spanText: HTMLSpanElement = document.createElement('span');
      spanText.textContent = task.text;
      spanText.className = 'task-text';
      li.appendChild(spanText);

      // Edit button
      const editBtn: HTMLButtonElement = document.createElement('button');
      editBtn.textContent = 'Edit';
      editBtn.className = 'edit-btn';
      li.appendChild(editBtn);

      // Delete button
      const deleteSpan: HTMLSpanElement = document.createElement("span");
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

function updateCounter(): void {
  const total = listContainer.querySelectorAll('li').length;
  const completed = listContainer.querySelectorAll('li.checked').length;
  const remaining = total - completed;
  taskCounter.textContent = `Total: ${total} | Completed: ${completed} | Remaining: ${remaining}`;
}

markAllBtn.onclick = (): void => {
  listContainer.querySelectorAll('li').forEach(li => {
    li.classList.add('checked');
  });
  saveData();
  updateCounter();
};

clearCompletedBtn.onclick = (): void => {
  listContainer.querySelectorAll('li.checked').forEach(li => {
    li.classList.add('deleting');
    li.addEventListener('animationend', () => {
      li.remove();
      saveData();
      updateCounter();
    }, { once: true });
  });
};