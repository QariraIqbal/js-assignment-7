const taskInput = document.getElementById('taskInput');
  const todoList = document.getElementById('todoList');

  let editingTask = null;

  function addOrUpdateTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
      alert("Please enter a task");
      return;
    }
    if (editingTask) {
      // Update existing task
      editingTask.querySelector('.task-text').innerText = taskText;
      editingTask.querySelector('.task-text').classList.remove('completed');
      editingTask = null;
    } else {
      // Add new task
      const li = document.createElement('li');
      li.className = 'todo-item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.onclick = () => {
        li.querySelector('.task-text').classList.toggle('completed');
      };

      const taskTextSpan = document.createElement('span');
      taskTextSpan.className = 'task-text';
      taskTextSpan.innerText = taskText;

      const btnGroup = document.createElement('div');
      btnGroup.className = 'btn-group';

      const editBtn = document.createElement('button');
      editBtn.className = 'edit-btn';
      editBtn.innerText = 'Edit';
      editBtn.onclick = () => {
        taskInput.value = taskTextSpan.innerText;
        editingTask = li;
        taskInput.focus();
      };

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.innerHTML = '&times;';
      deleteBtn.onclick = () => {
        todoList.removeChild(li);
        if (editingTask === li) {
          taskInput.value = "";
          editingTask = null;
        }
      };

      const completeBtn = document.createElement('button');
      completeBtn.className = 'complete-btn';
      completeBtn.innerText = 'Done';
      completeBtn.onclick = () => {
        taskTextSpan.classList.toggle('completed');
      };

      btnGroup.appendChild(editBtn);
      btnGroup.appendChild(completeBtn);
      btnGroup.appendChild(deleteBtn);

      li.appendChild(checkbox);
      li.appendChild(taskTextSpan);
      li.appendChild(btnGroup);

      todoList.appendChild(li);
    }

    taskInput.value = "";
  }

  function clearCompleted() {
    document.querySelectorAll('.task-text.completed').forEach(item => {
      const li = item.closest('.todo-item');
      todoList.removeChild(li);
    });
  }

  document.getElementById('taskInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      addOrUpdateTask();
    }
  });