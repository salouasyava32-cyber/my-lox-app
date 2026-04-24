// Получаем элементы
const nameDisplay = document.getElementById('nameDisplay');
const nameInput = document.getElementById('nameInput');
const addBtn = document.getElementById('addBtn');
const resetBtn = document.getElementById('resetBtn');

// Переменные для хранения состояния
let originalName = 'Сява';  // Имя без "Лох"
let hasLoch = false;           // Добавлен ли уже "Лох"

// Функция обновления экрана
function updateDisplay() {
    if (hasLoch) {
        // Если есть "Лох", показываем с подсветкой
        nameDisplay.innerHTML = `${originalName} <span class="loch-highlight">Лох</span>`;
    } else {
        // Если нет "Лох", показываем просто имя
        nameDisplay.textContent = originalName;
    }
}

// Функция добавления "Лох"
function addLoch() {
    if (!hasLoch) {
        hasLoch = true;
        updateDisplay();
    }
}

// Функция сброса (убираем "Лох")
function resetName() {
    if (hasLoch) {
        hasLoch = false;
        updateDisplay();
    }
}


// Навешиваем обработчики событий
addBtn.addEventListener('click', addLoch);
resetBtn.addEventListener('click', resetName);
nameInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        changeName();
    }
});