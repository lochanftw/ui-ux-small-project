document.addEventListener('DOMContentLoaded', () => {
  let tasks = [];
  let editingTaskId = null;

  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const pendingTasksList = document.getElementById('pending-tasks');
  const completedTasksList = document.getElementById('completed-tasks');
  const pendingCountSpan = document.getElementById('pending-count');
  const completedCountSpan = document.getElementById('completed-count');

  const loadTasks = () => {
    try {
      const storedTasks = localStorage.getItem('live_laugh_plan_tasks');
      if (storedTasks) {
        tasks = JSON.parse(storedTasks);
      }
    } catch (e) {
      console.error('Failed to load tasks from local storage:', e);
      tasks = [];
    }
  };

  const saveTasks = () => {
    try {
      localStorage.setItem('live_laugh_plan_tasks', JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to save tasks to local storage:', e);
    }
  };

  const formatDateTime = (epochMs) => {
    if (!epochMs) return '';
    const date = new Date(epochMs);
    
    const optionsDate = { month: 'short', day: 'numeric' };
    const dateStr = date.toLocaleDateString('en-US', optionsDate);
    
    const optionsTime = { hour: 'numeric', minute: '2-digit', hour12: true };
    const timeStr = date.toLocaleTimeString('en-US', optionsTime);
    
    return `${dateStr} at ${timeStr}`;
  };

  const icons = {
    check: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><polyline points="3 6 5 6 21 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 22C2 22 6 18 12 18C18 18 22 22 22 22" stroke-linecap="round"/><path d="M12 2C12 2 8 6 8 12C8 18 12 22 12 22C12 22 16 18 16 12C16 6 12 2 12 2Z" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 2V22" stroke-linecap="round"/><path d="M12 8C10.5 9 9.5 10.5 9 12" stroke-linecap="round"/><path d="M12 14C13.5 15 14.5 16.5 15 18" stroke-linecap="round"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const render = () => {
    const pendingTasks = tasks.filter(t => !t.completed);
    const completedTasks = tasks.filter(t => t.completed);

    pendingCountSpan.textContent = `${pendingTasks.length} pending`;
    completedCountSpan.textContent = `${completedTasks.length} completed`;

    pendingTasksList.innerHTML = '';
    completedTasksList.innerHTML = '';

    if (pendingTasks.length === 0) {
      pendingTasksList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${icons.leaf}</div>
          <p class="empty-state-text">All is well. Your plate is clear. Take a moment to breathe.</p>
        </div>
      `;
    } else {
      pendingTasks.forEach(task => {
        pendingTasksList.appendChild(createTaskElement(task));
      });
    }

    if (completedTasks.length === 0) {
      completedTasksList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${icons.heart}</div>
          <p class="empty-state-text">Step by step, the journey unfolds. Nothing completed yet.</p>
        </div>
      `;
    } else {
      completedTasks.forEach(task => {
        completedTasksList.appendChild(createTaskElement(task));
      });
    }
  };

  const createTaskElement = (task) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.dataset.id = task.id;

    const isEditing = editingTaskId === task.id;

    const taskHeader = document.createElement('div');
    taskHeader.className = 'task-header';

    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'toggle-btn';
    toggleBtn.setAttribute('aria-label', task.completed ? 'Mark pending' : 'Mark complete');
    toggleBtn.innerHTML = icons.check;
    toggleBtn.addEventListener('click', () => toggleTaskComplete(task.id));
    taskHeader.appendChild(toggleBtn);

    const textContainer = document.createElement('div');
    textContainer.className = 'task-text-container';

    if (isEditing) {
      const editWrapper = document.createElement('div');
      editWrapper.className = 'edit-input-wrapper';

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'edit-input';
      input.value = task.text;
      input.maxLength = 120;

      const saveBtn = document.createElement('button');
      saveBtn.className = 'edit-save-btn';
      saveBtn.textContent = 'Save';

      const saveAction = () => {
        const value = input.value.trim();
        if (value) {
          updateTaskText(task.id, value);
        }
      };

      saveBtn.addEventListener('click', saveAction);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          saveAction();
        } else if (e.key === 'Escape') {
          editingTaskId = null;
          render();
        }
      });

      editWrapper.appendChild(input);
      editWrapper.appendChild(saveBtn);
      textContainer.appendChild(editWrapper);

      setTimeout(() => input.focus(), 0);
    } else {
      const textSpan = document.createElement('span');
      textSpan.className = 'task-text';
      textSpan.textContent = task.text;
      textContainer.appendChild(textSpan);
    }
    taskHeader.appendChild(textContainer);

    const taskFooter = document.createElement('div');
    taskFooter.className = 'task-footer';

    const timeBox = document.createElement('div');
    timeBox.className = 'task-time-box';

    const createdTimeSpan = document.createElement('span');
    createdTimeSpan.className = 'task-timestamp';
    createdTimeSpan.textContent = `Added ${formatDateTime(task.createdTime)}`;
    timeBox.appendChild(createdTimeSpan);

    if (task.completed && task.completedTime) {
      const completedTimeSpan = document.createElement('span');
      completedTimeSpan.className = 'task-timestamp';
      completedTimeSpan.textContent = `Done ${formatDateTime(task.completedTime)}`;
      timeBox.appendChild(completedTimeSpan);
    }
    taskFooter.appendChild(timeBox);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    if (!task.completed && !isEditing) {
      const editBtn = document.createElement('button');
      editBtn.className = 'action-btn edit-btn';
      editBtn.setAttribute('aria-label', 'Edit task');
      editBtn.innerHTML = icons.edit;
      editBtn.addEventListener('click', () => {
        editingTaskId = task.id;
        render();
      });
      actionsDiv.appendChild(editBtn);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'action-btn delete-btn';
    deleteBtn.setAttribute('aria-label', 'Delete task');
    deleteBtn.innerHTML = icons.trash;
    deleteBtn.addEventListener('click', () => deleteTask(task.id));
    actionsDiv.appendChild(deleteBtn);

    taskFooter.appendChild(actionsDiv);

    li.appendChild(taskHeader);
    li.appendChild(taskFooter);

    return li;
  };

  const addTask = (text) => {
    const newTask = {
      id: 'task_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      text: text,
      completed: false,
      createdTime: Date.now(),
      completedTime: null
    };
    tasks.push(newTask);
    saveTasks();
    render();
  };

  const toggleTaskComplete = (id) => {
    tasks = tasks.map(task => {
      if (task.id === id) {
        const completed = !task.completed;
        return {
          ...task,
          completed: completed,
          completedTime: completed ? Date.now() : null
        };
      }
      return task;
    });
    if (editingTaskId === id) {
      editingTaskId = null;
    }
    saveTasks();
    render();
  };

  const updateTaskText = (id, newText) => {
    tasks = tasks.map(task => {
      if (task.id === id) {
        return { ...task, text: newText };
      }
      return task;
    });
    editingTaskId = null;
    saveTasks();
    render();
  };

  const deleteTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
    if (editingTaskId === id) {
      editingTaskId = null;
    }
    saveTasks();
    render();
  };

  taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (text) {
      addTask(text);
      taskInput.value = '';
      taskInput.focus();
    }
  });

  loadTasks();
  render();
});
