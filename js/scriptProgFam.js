// scriptProgFam.js - CÓDIGO MODIFICADO PARA INCLUIR CÁLCULO SEMANAL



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



// CAMBIO: Selectores para el círculo (contenedor) y el texto (span)

const circleContainer = document.querySelector('.progress-percentage');

const circleText = document.getElementById('progress-text');



// Elementos del Modal

const modal = document.getElementById('task-modal');

const addTaskBtn = document.getElementById('add-task-btn');

const closeModalBtn = document.querySelector('.close-btn');

const modalDateDisplay = document.getElementById('modal-date-display');

const taskInput = document.getElementById('task-input');

const saveTaskBtn = document.getElementById('save-task-btn');



// --- Funciones de Utilidad ---



const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",

    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"

];



/**

* Normaliza una fecha a un string clave (YYYY-MM-DD) para localStorage.

* @param {Date} date - Objeto Date a normalizar.

* @returns {string} - La clave de fecha.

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

* Carga todas las tareas de localStorage de forma segura.

* @returns {Object} - Un objeto con las tareas, donde la clave es YYYY-MM-DD.

*/

function loadTasks() {

    const tasksJson = localStorage.getItem('calendarTasks');

    try {

        return tasksJson ? JSON.parse(tasksJson) : {};

    } catch (e) {

        console.error("Error al analizar las tareas desde localStorage:", e);

        return {}; // Devuelve un objeto vacío si los datos están corruptos

    }

}



/**

* Guarda el objeto de tareas completo en localStorage.

* @param {Object} tasks - El objeto de tareas.

*/

function saveTasks(tasks) {

    localStorage.setItem('calendarTasks', JSON.stringify(tasks));

}



// NUEVO: Función para calcular el progreso de un día específico

/**

* Calcula el porcentaje de completitud de tareas para una fecha dada.

* @param {Date} date - Objeto Date del día a calcular.

* @returns {number} - Porcentaje de 0 a 100.

*/

function calculateDailyProgress(date) {

    const dateKey = formatDateKey(date);

    const allTasks = loadTasks();

    const tasks = allTasks[dateKey] || [];


    const totalTasks = tasks.length;


    if (totalTasks === 0) {

        return 0;

    }



    const completedTasks = tasks.filter(task => task.completed).length;

    return Math.round((completedTasks / totalTasks) * 100);

}





/**

* Calcula y actualiza el porcentaje de progreso del círculo (el porcentaje diario).

*/

function updateProgressCircle() {

    // Usa la nueva función de cálculo diario para la fecha seleccionada

    const percentage = calculateDailyProgress(selectedDate);


    // Actualiza el texto y el contenedor

    circleText.textContent = `${percentage}%`;

    circleContainer.style.setProperty('--progreso', `${percentage}%`);

}



// --- Funcionalidad Semanal (NUEVO) ---



/**

* Obtiene la fecha del Lunes (Día 1) de la semana de la fecha dada.

* @param {Date} date - Objeto Date de referencia.

* @returns {Date} - El objeto Date del lunes de esa semana.

*/

function getStartOfWeek(date) {

    const d = new Date(date);

    const day = d.getDay(); // 0 (Dom) a 6 (Sáb)

    // Ajuste: Si es domingo (0), restamos 6 días. Si no, restamos (día-1).

    const diff = d.getDate() - day + (day === 0 ? -6 : 1);

    const startOfWeek = new Date(d.getFullYear(), d.getMonth(), diff);

    startOfWeek.setHours(0, 0, 0, 0); // Normalizar

    return startOfWeek;

}



/**

* Calcula el progreso semanal (Lunes a Domingo) como el promedio de los 7 días

* y lo guarda en localStorage.

*/

function calculateWeeklyProgress() {

    const today = new Date();

    // Empezamos el cálculo en el Lunes de la semana actual

    const startOfWeek = getStartOfWeek(today);

    let totalProgressSum = 0;

    let daysCounted = 0;



    for (let i = 0; i < 7; i++) {

        const date = new Date(startOfWeek);

        date.setDate(startOfWeek.getDate() + i);


        // Obtenemos el progreso diario (0-100)

        const dailyProgress = calculateDailyProgress(date);

        totalProgressSum += dailyProgress;

        daysCounted++;

    }



    // El progreso semanal es el promedio de los 7 días

    const weeklyAveragePercentage = daysCounted > 0 ? Math.round(totalProgressSum / daysCounted) : 0;


    // Guardar en localStorage bajo la clave para recompensas

    localStorage.setItem('weeklyFamilyProgress', weeklyAveragePercentage);

}



// --- Funcionalidad del Calendario (MODIFICADA) ---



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


    // Ajuste para que la semana empiece en LUN (0-6 donde 0=Dom. Lunes debe ser 0)

    let startDayIndex = firstDayOfMonth.getDay();

    startDayIndex = startDayIndex === 0 ? 6 : startDayIndex - 1;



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


        const dayTasks = allTasks[dateKey] || [];

        if (dayTasks.length > 0) {

            const allCompleted = dayTasks.every(task => task.completed);

            if (allCompleted) {

                classes += ' task-done';

            } else {

                classes += ' active-task';

            }

        }



        const dateCell = document.createElement('div');

        dateCell.className = classes;

        dateCell.textContent = day;

        dateCell.dataset.date = dateKey;

        calendarDatesEl.appendChild(dateCell);

    }


    highlightSelectedDate();

    renderTasksForSelectedDate();


    // LLAMADA CLAVE: Calcular y guardar el progreso semanal cada vez que se redibuja el calendario

    calculateWeeklyProgress();

}



prevMonthBtn.addEventListener('click', () => {

    currentMonth--;

    if (currentMonth < 0) {

        currentMonth = 11;

        currentYear--;

    }

    renderCalendar();

});



nextMonthBtn.addEventListener('click', () => {

    currentMonth++;

    if (currentMonth > 11) {

        currentMonth = 0;

        currentYear++;

    }

    renderCalendar();

});



function highlightSelectedDate() {

    document.querySelectorAll('.date-cell').forEach(cell => {

        cell.classList.remove('selected-date');

    });



    const selectedDateKey = formatDateKey(selectedDate);

    const selectedCell = document.querySelector(`.date-cell[data-date="${selectedDateKey}"]`);

    if (selectedCell) {

        selectedCell.classList.add('selected-date');

    }



    const displayDate = selectedDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });

    selectedDateDisplay.textContent = displayDate;

}



calendarDatesEl.addEventListener('click', (e) => {

    if (e.target.classList.contains('date-cell') && e.target.dataset.date) {

        const dateKey = e.target.dataset.date;

        const [year, month, day] = dateKey.split('-').map(Number);


        selectedDate = new Date(year, month - 1, day);

        selectedDate.setHours(0, 0, 0, 0);



        highlightSelectedDate();

        renderTasksForSelectedDate();

    }

});



// --- Funcionalidad de Tareas (MODIFICADA PARA LLAMAR A calculateWeeklyProgress) ---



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



        li.innerHTML = `

<div class="task-info">

<input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>

<span class="task-text">${task.text}</span>

</div>

<button class="delete-task-btn" data-index="${index}">

<i class="fas fa-trash-alt"></i>

</button>`;


        li.querySelector('.task-checkbox').addEventListener('change', toggleTaskCompletion);

        li.querySelector('.delete-task-btn').addEventListener('click', deleteTask);



        taskListEl.appendChild(li);

    });


    updateProgressCircle();

    calculateWeeklyProgress(); // AÑADIDO: Recalcular al mostrar tareas

}



function toggleTaskCompletion(e) {

    const listItem = e.target.closest('.task-item');

    const index = parseInt(listItem.dataset.index);

    const dateKey = formatDateKey(selectedDate);


    const allTasks = loadTasks();

    const tasks = allTasks[dateKey];



    if (tasks && index < tasks.length) {

        tasks[index].completed = e.target.checked;

        saveTasks(allTasks);

        listItem.classList.toggle('completed', e.target.checked);

        updateProgressCircle();

        calculateWeeklyProgress(); // LLAMADA CLAVE

        renderCalendar();

    }

}



function deleteTask(e) {

    const index = parseInt(e.currentTarget.dataset.index);

    const dateKey = formatDateKey(selectedDate);

    const allTasks = loadTasks();


    if (allTasks[dateKey]) {

        allTasks[dateKey].splice(index, 1);

        if (allTasks[dateKey].length === 0) {

            delete allTasks[dateKey];

        }

        saveTasks(allTasks);

        renderTasksForSelectedDate();

        calculateWeeklyProgress(); // LLAMADA CLAVE

        renderCalendar();

    }

}



function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === '') return;



    const dateKey = formatDateKey(selectedDate);

    const allTasks = loadTasks();



    const newTask = { text: taskText, completed: false };



    if (!allTasks[dateKey]) {

        allTasks[dateKey] = [];

    }



    allTasks[dateKey].push(newTask);

    saveTasks(allTasks);



    taskInput.value = '';

    modal.style.display = 'none';



    renderTasksForSelectedDate();

    calculateWeeklyProgress(); // LLAMADA CLAVE

    renderCalendar();

}



// --- Funcionalidad del Modal ---

addTaskBtn.addEventListener('click', () => {

    modalDateDisplay.textContent = selectedDateDisplay.textContent;

    modal.style.display = 'flex'; // Usar flex para centrar

    taskInput.focus();

});



closeModalBtn.addEventListener('click', () => {

    modal.style.display = 'none';

});



window.addEventListener('click', (event) => {

    if (event.target === modal) {

        modal.style.display = 'none';

    }

});



saveTaskBtn.addEventListener('click', addTask);



taskInput.addEventListener('keypress', (e) => {

    if (e.key === 'Enter') {

        addTask();

    }

});



// --- Inicialización ---

const today = new Date();

currentMonth = today.getMonth();

currentYear = today.getFullYear();

selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

selectedDate.setHours(0, 0, 0, 0);



renderCalendar(); // Inicia el calendario y llama a calculateWeeklyProgress() por primera vez



// scriptProgFam.js - CÓDIGO MODIFICADO PARA INCLUIR POPUP DE COMPLETADO

// ... [Tus declaraciones de variables existentes] ...

// NUEVO: Elemento del Popup de Tarea Completada
const completionPopup = document.getElementById('completion-popup'); 

// ... [Tus funciones de utilidad existentes] ...

// NUEVO: Función para mostrar el popup
/**
 * Muestra el popup de confirmación con una transición y lo oculta después de 2 segundos.
 */
function showCompletionPopup() {
    // Añade la clase 'show' para iniciar las transiciones CSS (opacidad y escala)
    completionPopup.classList.add('show');
    
    // Ocultar automáticamente después de 2 segundos para una experiencia fluida
    setTimeout(() => {
        completionPopup.classList.remove('show');
    }, 2000); 
}


// ... [El resto de tus funciones de calendario y tareas (renderCalendar, renderTasksForSelectedDate, etc.)] ...

function toggleTaskCompletion(e) { 
    const listItem = e.target.closest('.task-item'); 
    const index = parseInt(listItem.dataset.index); 
    const dateKey = formatDateKey(selectedDate); 
    
    const allTasks = loadTasks(); 
    const tasks = allTasks[dateKey]; 

    if (tasks && index < tasks.length) { 
        const isCompleted = e.target.checked;
        tasks[index].completed = isCompleted; 
        saveTasks(allTasks); 
        listItem.classList.toggle('completed', isCompleted); 
        
        // --- LÓGICA CLAVE: Mostrar el popup al completar ---
        if (isCompleted) {
            showCompletionPopup();
        }
        // ---------------------------------------------------
        
        updateProgressCircle(); 
        calculateWeeklyProgress(); // LLAMADA CLAVE 
        renderCalendar();  
    } 
} 

// ... [El resto de tus funciones (deleteTask, addTask, listeners de modal, etc.)] ...

// ... [Inicialización (renderCalendar)] ...