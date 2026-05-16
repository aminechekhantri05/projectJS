const addBtn        = document.getElementById('add-btn');
const titleInput    = document.getElementById('task-title');
const subjectSelect = document.getElementById('task-subject');
const prioritySelect= document.getElementById('task-priority');
const taskList      = document.getElementById('task-list');
const emptyState    = document.getElementById('empty-state');
const totalCount    = document.getElementById('total-count');
const doneCount     = document.getElementById('done-count');
const todoCount     = document.getElementById('todo-count');
const filterBtns    = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateStats() {
  const total     = tasks.length;
  const done      = tasks.filter(function(t) { return t.done; }).length;
  const remaining = total - done;

  totalCount.textContent = total;
  doneCount.textContent  = done;
  todoCount.textContent  = remaining;
}

function renderTasks() {
  let filtered = tasks.filter(function(task) {
    if (currentFilter === 'all')    return true;
    if (currentFilter === 'done')   return task.done === true;
    if (currentFilter === 'todo')   return task.done === false;
    if (currentFilter === 'high')   return task.priority === 'high';
    if (currentFilter === 'math')   return task.subject === 'math';
    if (currentFilter === 'science')return task.subject === 'science';
    return true;
  });

  taskList.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
  }

  filtered.forEach(function(task) {
    const item = document.createElement('div');
    item.className = 'task-item' + (task.done ? ' done' : '');

    item.innerHTML =
      '<input type="checkbox" ' + (task.done ? 'checked' : '') + ' data-id="' + task.id + '" />' +
      '<div class="task-info">' +
        '<div class="task-title">' + task.title + '</div>' +
        '<div class="task-meta">' +
          '<span class="badge badge-' + task.subject + '">' + task.subject + '</span>' +
          '<span class="priority-' + task.priority + '">' + task.priority + '</span>' +
        '</div>' +
      '</div>' +
      '<button class="delete-btn" data-id="' + task.id + '">🗑</button>';

    taskList.appendChild(item);
  });

  updateStats();
}

addBtn.addEventListener('click', function() {
  const title = titleInput.value.trim();

  if (title === '') {
    alert('Please write a task title!');
    return;
  }

  const newTask = {
    id      : Date.now(),
    title   : title,
    subject : subjectSelect.value,
    priority: prioritySelect.value,
    done    : false
  };

  tasks.push(newTask);
  saveTasks();
  titleInput.value = '';
  renderTasks();
});

taskList.addEventListener('click', function(e) {

  if (e.target.classList.contains('delete-btn')) {
    const id = Number(e.target.dataset.id);
    tasks = tasks.filter(function(t) { return t.id !== id; });
    saveTasks();
    renderTasks();
  }

  if (e.target.type === 'checkbox') {
    const id = Number(e.target.dataset.id);
    tasks = tasks.map(function(t) {
      if (t.id === id) t.done = e.target.checked;
      return t;
    });
    saveTasks();
    renderTasks();
  }
});

filterBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {
    filterBtns.forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();