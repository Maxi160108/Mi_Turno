// La fecha actual de visualización del calendario (por defecto al mes actual)
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDate = new Date(); // La fecha actualmente seleccionada
selectedDate.setHours(0, 0, 0, 0); // Normalizar hora para comparación

const calendarDatesEl = document.getElementById('calendar-dates');
const monthYearHeader = document.getElementById('current-month-year');
const prevMonthBtn = document.querySelector('.prev-month');
const nextMonthBtn = document.querySelector('.next-month');
const selectedDateDisplay = document.getElementById('selected-date-display');
const taskListEl = document.getElementById('task-list');
const noTasksMessage = document.getElementById('no-tasks-message');

// Elemento del círculo de progreso
const circleElement = document.querySelector('.porcentaje-circulo'); 

// --- Funciones de Utilidad (Inmutables) ---

const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

/**
 * Normaliza una fecha a un string clave (YYYY-MM-DD) para localStorage.
 */
function formatDateKey(date) {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
}

/**
 * Carga todas las tareas de localStorage.
 */
function loadTasks() {
    const tasksJson = localStorage.getItem('calendarTasks');
    return tasksJson ? JSON.parse(tasksJson) : {};
}

/**
 * Guarda el objeto de tareas completo en localStorage.
 */
function saveTasks(tasks) {
    localStorage.setItem('calendarTasks', JSON.stringify(tasks));
}

/**
 * Calcula y actualiza el porcentaje de progreso del círculo.
 */
function updateProgressCircle() {
    const dateKey = formatDateKey(selectedDate);
    const allTasks = loadTasks();
    const tasks = allTasks[dateKey] || [];
    
    const totalTasks = tasks.length;
    
    if (totalTasks === 0) {
        circleElement.textContent = '0%';
        circleElement.style.setProperty('--progreso', '0%');
        return;
    }

    const completedTasks = tasks.filter(task => task.completed).length;
    const percentage = Math.round((completedTasks / totalTasks) * 100);
    
    circleElement.textContent = `${percentage}%`;
    circleElement.style.setProperty('--progreso', `${percentage}%`);
}

// --- Funcionalidad del Calendario (Mismo que el admin) ---

/**
 * Dibuja el calendario para el mes y año actual.
 */
function renderCalendar() {
    const today = new Date();
    today.setHours(0, 0, 0, 0); 

    monthYearHeader.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    calendarDatesEl.innerHTML = ''; 

    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const startDayIndex = firstDayOfMonth.getDay(); 

    for (let i = 0; i < startDayIndex; i++) {
        calendarDatesEl.innerHTML += '<div></div>';
    }

    const allTasks = loadTasks();

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const dateKey = formatDateKey(date);
        let classes = 'date-cell';

        if (date.getTime() === today.getTime()) {
            classes += ' today';
        }

        if (date.getTime() === selectedDate.getTime()) {
            classes += ' selected-date';
        }
        
        const dayTasks = allTasks[dateKey] || [];
        const hasPendingTasks = dayTasks.some(task => !task.completed);
        const allCompleted = dayTasks.length > 0 && dayTasks.every(task => task.completed);
        
        if (allCompleted) {
            classes += ' task-done';
        } else if (hasPendingTasks) {
            classes += ' active-task';
        }

        const dateCell = document.createElement('div');
        dateCell.className = classes;
        dateCell.textContent = day;
        dateCell.dataset.date = dateKey; 
        calendarDatesEl.appendChild(dateCell);
    }
    
    highlightSelectedDate();
    renderTasksForSelectedDate();
}

/**
 * Navega al mes anterior.
 */
prevMonthBtn.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

/**
 * Navega al mes siguiente.
 */
nextMonthBtn.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});

/**
 * Resalta visualmente el día seleccionado.
 */
function highlightSelectedDate() {
    document.querySelectorAll('.date-cell').forEach(cell => {
        cell.classList.remove('selected-date');
    });

    const selectedDateKey = formatDateKey(selectedDate);
    const selectedCell = document.querySelector(`.date-cell[data-date="${selectedDateKey}"]`);
    if (selectedCell) {
        selectedCell.classList.add('selected-date');
    }

    const displayDate = selectedDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    selectedDateDisplay.textContent = displayDate;
}

// Escuchador de clics en las fechas
calendarDatesEl.addEventListener('click', (e) => {
    if (e.target.classList.contains('date-cell')) {
        const dateKey = e.target.dataset.date;
        const [year, month, day] = dateKey.split('-').map(Number);
        
        selectedDate = new Date(year, month - 1, day);
        selectedDate.setHours(0, 0, 0, 0);

        highlightSelectedDate();
        renderTasksForSelectedDate();
    }
});

// --- Funcionalidad de Tareas (Solo Marcar) ---

/**
 * Dibuja la lista de tareas para la fecha actualmente seleccionada.
 */
function renderTasksForSelectedDate() {
    const dateKey = formatDateKey(selectedDate);
    const allTasks = loadTasks();
    const tasks = allTasks[dateKey] || [];

    taskListEl.innerHTML = '';
    noTasksMessage.style.display = tasks.length === 0 ? 'block' : 'none';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.index = index;

        // Estructura sin el botón de eliminar
        li.innerHTML = `
            <div class="task-info">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${task.text}</span>
            </div>
            `;
        
        // Solo agrega el manejador para marcar/desmarcar
        li.querySelector('.task-checkbox').addEventListener('change', toggleTaskCompletion);

        taskListEl.appendChild(li);
    });
    
    updateProgressCircle();
}

/**
 * Marca o desmarca una tarea como completada y actualiza localStorage.
 */
function toggleTaskCompletion(e) {
    const listItem = e.target.closest('.task-item');
    const index = parseInt(listItem.dataset.index);
    const dateKey = formatDateKey(selectedDate);
    
    const allTasks = loadTasks();
    const tasks = allTasks[dateKey];

    if (tasks && index >= 0 && index < tasks.length) {
        tasks[index].completed = e.target.checked;
        saveTasks(allTasks);

        listItem.classList.toggle('completed', e.target.checked);
        
        updateProgressCircle();
        renderCalendar(); 
    }
}

// --- Inicialización ---

// Seleccionar el día de hoy por defecto
const today = new Date();
currentMonth = today.getMonth();
currentYear = today.getFullYear();
selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
selectedDate.setHours(0, 0, 0, 0);

// Iniciar el calendario
renderCalendar();