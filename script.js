
const taskInput = document.getElementById('taskInput');
const dueDateInput = document.getElementById('dueDateInput');
const prioritySelect = document.getElementById('priority');
const taskList = document.getElementById('taskList');

let tasks = [];
let filter = 'all';


function addTask() {

const text = taskInput.value.trim();
const dueDate = dueDateInput.value;
const priority = prioritySelect.value;

if (!text) {
    alert ('من فضلك اكتب مهمه')
    return;
}

tasks.push({
text: text,
completed: false,
dueDate: dueDate,
priority: priority,
});

alert('تمت المهمه بنجاح');

taskInput.value = '';
dueDateInput.value = '';

renderTasks();
}

function deleteTask(index) {
tasks.splice(index, 1);
renderTasks();
}

function getFilteredTasks() {
  if (filter === 'all') return tasks;
  if (filter === 'completed') return tasks.filter(t => t.completed);
  if (filter === 'pending') return tasks.filter(t => !t.completed);
}

function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks = getFilteredTasks();

  filteredTasks.forEach((task, filteredIndex) => {
    const index = tasks.indexOf(task);

    const li = document.createElement('li');
    li.classList.add(task.priority);

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.onchange = () => {
      tasks[index].completed = checkbox.checked;
      renderTasks();
    };

    const span = document.createElement('span');
    span.textContent = task.text;
    if (task.completed) {
      span.style.textDecoration = 'line-through';
      span.style.color = 'white';
    }
    const dueSpan = document.createElement('span');
    dueSpan.textContent = task.dueDate ? `- موعد: ${task.dueDate}`  : '';
    if (task.dueDate) {
      const today = new Date();
      const due = new Date(task.dueDate);
      today.setHours(0,0,0,0);
      due.setHours(0,0,0,0);

      if (due < today) {
        dueSpan.style.color = 'red'; 
      } else if ((due - today) / (1000*60*60*24) <= 2) {
        dueSpan.style.color = 'orange';
      }
    }
    const editBtn = document.createElement('button');
    editBtn.textContent = 'تعديل';
    editBtn.onclick = () => {
      const newText = prompt('عدل المهمة:', task.text);
      if (newText !== null && newText.trim() !== '') {
        tasks[index].text = newText.trim();
        renderTasks();
      }
    };
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'حذف';
    deleteBtn.onclick = () => {
      if (confirm('هل أنت متأكد من حذف المهمة؟')) {
        deleteTask(index);
      }
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(dueSpan);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}
document.getElementById('showAll').onclick = () => { filter = 'all'; renderTasks(); };
document.getElementById('showCompleted').onclick = () => { filter = 'completed'; renderTasks(); };
document.getElementById('showPending').onclick = () => { filter = 'pending'; renderTasks(); };

const addTaskBtn = document.getElementById('addTaskBtn');
addTaskBtn.addEventListener('click', addTask);


const sortable = new Sortable(taskList, {
  animation: 150,
  onEnd: function(evt) {
    const item = tasks.splice(evt.oldIndex, 1)[0];
    tasks.splice(evt.newIndex, 0, item);
    renderTasks();
  },
});


renderTasks();

