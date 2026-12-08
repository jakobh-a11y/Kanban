const input = document.getElementById('input');
const Ny = document.getElementById('Ny');
const Ågjøre = document.getElementById('a-gjore');
const pågående = document.getElementById('Pågående');
const ferdig = document.getElementById('Ferdig');

const STORAGE_KEY = 'taskHubData';
const columns = { todo: Ågjøre, 'in-progress': pågående, done: ferdig };
const nextStatus = { todo: 'in-progress', 'in-progress': 'done', done: 'todo' };
let data;

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderTasks() {
    Object.values(columns).forEach(column => column.replaceChildren());
    data.tasks.forEach(task => {
        const li = document.createElement('li');
        li.append(document.createTextNode(task.title + ' '));

        const slett = document.createElement('button');
        slett.textContent = 'X';
        slett.classList.add('slett-knapp');
        slett.addEventListener('click', () => {
            data.tasks = data.tasks.filter(item => item.id !== task.id);
            saveData();
            renderTasks();
        });

        const flytt = document.createElement('button');
        flytt.textContent = '->';
        flytt.classList.add('flytt-knapp');
        flytt.addEventListener('click', () => {
            task.status = nextStatus[task.status];
            saveData();
            renderTasks();
        });

        li.append(slett, flytt);
        columns[task.status]?.appendChild(li);
    });
}

function addTask() {
    const title = input.value.trim();
    if (!title || !data) {
        return;
    }
    data.tasks.push({
        id: crypto.randomUUID(),
        projectId: data.projects[0].id,
        title,
        description: '',
        status: 'todo',
        priority: 'medium',
        date: null,
        tags: []
    });
    input.value = '';
    saveData();
    renderTasks();
}

Ny.addEventListener('click', addTask);

const toggleMode = document.getElementById('toggle-mode');

toggleMode.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

async function loadData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        data = JSON.parse(saved);
    } else {
        const response = await fetch('./data.json');
        if (!response.ok) throw new Error('Kunne ikke laste data.json');
        data = await response.json();
        saveData();
    }
    renderTasks();
}

loadData().catch(error => console.error(error));
