let quests = [];
let currentQuestIndex = 0;
let solvedCount = 0;

// Загружаем задания из файла data.json
fetch('data.json')
    .then(response => response.json())
    .then(data => {
        quests = data.quests;
        showStartScreen();
    });

// Стартовый экран
function showStartScreen() {
    const screen = document.getElementById('screen');
    screen.innerHTML = `
        <div class="module-title">🚨 Аварийное сообщение</div>
        <div class="module-description">
            <p><strong>От:</strong> Игорь Петрович (преподаватель)</p>
            <p><strong>Кому:</strong> Юлия</p>
            <br>
            <p>«Юлия! Ваш сайт недоделан, у вас не хватает важного элемента — кода! Из-за этого сайт целиком сломался. У вас не только не будет зачёта, к вам теперь и Новый год не придёт!»</p>
            <br>
            <p>«Даю вам время всё исправить. Восстановите 8 повреждённых модулей, чтобы запустить сайт.»</p>
        </div>
        <button class="action-btn" onclick="startQuest()">▶ Начать восстановление</button>
    `;
}

function startQuest() {
    currentQuestIndex = 0;
    showCurrentQuest();
}

// Показ текущего задания
function showCurrentQuest() {
    if (currentQuestIndex >= quests.length) {
        showFinalScreen();
        return;
    }

    const quest = quests[currentQuestIndex];
    const screen = document.getElementById('screen');

    let content = '';

    if (quest.type === 'quiz') {
        // Задание с вариантами ответов
        let optionsHtml = quest.options.map((opt, idx) => 
            `<button class="option-btn" onclick="checkAnswer(${idx})">${opt}</button>`
        ).join('');

        content = `
            <div class="module-title">Модуль ${currentQuestIndex + 1}: ${quest.title}</div>
            <div class="module-description">${quest.description}</div>
            <div class="options" id="options">${optionsHtml}</div>
        `;
    } else if (quest.type === 'physical') {
        // Физическое задание (поиск)
        content = `
            <div class="module-title">Модуль ${currentQuestIndex + 1}: ${quest.title}</div>
            <div class="module-description">${quest.description}</div>
            <button class="action-btn" onclick="completePhysical()">✅ Я нашёл(ла)!</button>
        `;
    } else if (quest.type === 'action') {
        // Задание на действие
        content = `
            <div class="module-title">Модуль ${currentQuestIndex + 1}: ${quest.title}</div>
            <div class="module-description">${quest.description}</div>
            <button class="action-btn" onclick="completePhysical()">✅ Выполнено!</button>
        `;
    }

    screen.innerHTML = content;
}

// Проверка ответа в quiz
function checkAnswer(selectedIdx) {
    const quest = quests[currentQuestIndex];
    const buttons = document.querySelectorAll('.option-btn');
    
    // Блокируем все кнопки
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIdx === quest.correct) {
        buttons[selectedIdx].classList.add('correct');
        setTimeout(() => showSuccessScreen(quest.successMessage), 800);
    } else {
        buttons[selectedIdx].classList.add('wrong');
        setTimeout(() => {
            buttons.forEach(btn => {
                btn.classList.remove('wrong');
                btn.disabled = false;
            });
        }, 1000);
    }
}

// Завершение физического задания
function completePhysical() {
    const quest = quests[currentQuestIndex];
    showSuccessScreen(quest.successMessage);
}

// Экран успеха модуля
function showSuccessScreen(message) {
    solvedCount++;
    const percent = Math.round((solvedCount / quests.length) * 100);
    
    // Обновляем прогресс-бар
    document.getElementById('progressFill').style.width = percent + '%';
    document.getElementById('progressText').textContent = percent + '%';

    // Обновляем визуальное состояние сайта
    updateVisualStage();

    const screen = document.getElementById('screen');
    screen.innerHTML = `
        <div class="success-screen">
            <div class="success-icon">✅</div>
            <div class="success-title">МОДУЛЬ ВОССТАНОВЛЕН!</div>
            <div class="success-message">${message}</div>
            <div class="hint">Прогресс: ${solvedCount} из ${quests.length}</div>
            <button class="action-btn" onclick="nextQuest()">▶ Следующий модуль</button>
        </div>
    `;
}

// Обновление визуальной стадии сайта
function updateVisualStage() {
    const body = document.body;
    // Убираем все предыдущие классы стадий
    for (let i = 0; i <= 8; i++) {
        body.classList.remove(`broken-stage-${i}`);
    }
    // Добавляем новый класс стадии
    body.classList.add(`broken-stage-${solvedCount}`);
}

function nextQuest() {
    currentQuestIndex++;
    showCurrentQuest();
}

// Финальный экран
function showFinalScreen() {
    const screen = document.getElementById('screen');
    screen.innerHTML = `
        <div class="final-screen">
            <div class="final-tree">🎄</div>
            <div class="final-title">СИСТЕМА ВОССТАНОВЛЕНА!</div>
            <div class="final-message">
                <p>Все модули работают.</p>
                <p>Новогодний протокол активирован.</p>
                <p>Зачёт поставлен автоматически 😉</p>
                <br>
                <p><strong>С Наступающим Новым Годом!</strong></p>
                <br>
                <p style="font-size: 14px; color: #888;">С любовью, ваша Юлия ❤️</p>
            </div>
        </div>
    `;
}
