document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const pendingTasksList = document.getElementById('pending-tasks-list');
    const completedTasksList = document.getElementById('completed-tasks-list');
    const clearPendingBtn = document.getElementById('clear-pending-btn');
    const clearCompletedBtn = document.getElementById('clear-completed-btn');

    // --- Event Listeners ---
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    clearPendingBtn.addEventListener('click', () => clearTasks('pending'));
    clearCompletedBtn.addEventListener('click', () => clearTasks('completed'));

    // Drag-and-drop event handlers
    const lists = [pendingTasksList, completedTasksList];
    lists.forEach(list => {
        list.addEventListener('dragover', (e) => {
            e.preventDefault();
            list.classList.add('drop-highlight');
        });

        list.addEventListener('dragleave', () => {
            list.classList.remove('drop-highlight');
        });

        list.addEventListener('drop', (e) => handleDrop(e, list.id));
    });

    // --- Core Functions ---
    function addTask() {
        const text = taskInput.value.trim();
        if (text === '') return;

        const task = {
            id: Date.now(),
            text,
            completed: false,
        };
        
        const tasks = getTasks();
        tasks.push(task);
        saveAllTasks(tasks);

        renderTasks();
        taskInput.value = '';
    }

    function renderTasks() {
        const tasks = getTasks();
        pendingTasksList.innerHTML = '';
        completedTasksList.innerHTML = '';

        tasks.forEach(task => {
            const li = createTaskElement(task);
            if (task.completed) {
                completedTasksList.appendChild(li);
            } else {
                pendingTasksList.appendChild(li);
            }
        });
    }

    function createTaskElement(task) {
        const li = document.createElement('li');
        li.dataset.id = task.id;
        li.setAttribute('draggable', true);

        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = task.text;
        taskText.setAttribute('contenteditable', !task.completed); // In-line editing

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        if (!task.completed) {
            const completeBtn = document.createElement('button');
            completeBtn.className = 'complete-btn';
            completeBtn.innerHTML = '<i class="fas fa-check"></i>';
            completeBtn.onclick = () => toggleComplete(task.id);
            actions.appendChild(completeBtn);
        }

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';
        deleteBtn.onclick = () => deleteTask(task.id);
        actions.appendChild(deleteBtn);

        li.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', li.dataset.id);
            setTimeout(() => li.classList.add('draggable'), 0);
        });

        li.addEventListener('dragend', () => {
            li.classList.remove('draggable');
            lists.forEach(list => list.classList.remove('drop-highlight'));
        });

        taskText.addEventListener('blur', () => {
            editTask(task.id, taskText.textContent);
        });

        if (task.completed) {
            li.classList.add('completed');
        }

        li.appendChild(taskText);
        li.appendChild(actions);

        return li;
    }

    function toggleComplete(id) {
        let tasks = getTasks();
        const task = tasks.find(t => t.id == id);
        if (task) {
            task.completed = true;
            saveAllTasks(tasks);
            renderTasks();
        }
    }

    function editTask(id, newText) {
        let tasks = getTasks();
        const task = tasks.find(t => t.id == id);
        if (task && newText.trim() !== '') {
            task.text = newText.trim();
            saveAllTasks(tasks);
        } else {
            // Revert on blur if empty or invalid
            renderTasks();
        }
    }

    function deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            let tasks = getTasks();
            tasks = tasks.filter(t => t.id != id);
            saveAllTasks(tasks);
            renderTasks();
        }
    }

    function clearTasks(listType) {
        if (confirm(`Are you sure you want to delete all ${listType} tasks?`)) {
            let tasks = getTasks();
            tasks = tasks.filter(t => (listType === 'pending' && t.completed) || (listType === 'completed' && !t.completed));
            saveAllTasks(tasks);
            renderTasks();
        }
    }

    function handleDrop(e, targetListId) {
        e.preventDefault();
        const id = e.dataTransfer.getData('text/plain');
        let tasks = getTasks();
        const task = tasks.find(t => t.id == id);
        
        if (task) {
            task.completed = (targetListId === 'completed-tasks-list');
            saveAllTasks(tasks);
            renderTasks();
        }
    }

    // --- Local Storage Functions ---
    function getTasks() {
        const tasks = localStorage.getItem('tasks');
        return tasks ? JSON.parse(tasks) : [];
    }

    function saveAllTasks(tasks) {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Initial rendering on page load
    renderTasks();
});