// === ЗАПАСНЫЕ задания (работают, если data.json не читается) ===
const DEFAULT_QUESTS = [
  {
    type: "quiz",
    title: "Идентификация пользователей",
    description: "Система должна убедиться, что доступ имеют правильные люди. Кто в нашей семье в этом году сказал: «Я больше никогда не буду это делать!»?",
    options: ["Мама", "Папа", "Брат", "Сестра"],
    correct: 0,
    successMessage: "Пользователи идентифицированы. Доступ разрешён."
  },
  {
    type: "quiz",
    title: "База данных воспоминаний",
    description: "Система потеряла семейные фото. В каком году мы были на море и забыли крем от загара?",
    options: ["2018", "2020", "2022", "2024"],
    correct: 2,
    successMessage: "Воспоминания восстановлены."
  },
  {
    type: "physical",
    title: "Поиск резервного сервера",
    description: "🔍 Резервный сервер физически повреждён. Найдите его в квартире. Подсказка: там, где «холодная энергия» (морозилка).",
    successMessage: "Резервный сервер подключён. Прогресс: 50%."
  },
  {
    type: "quiz",
    title: "Кулинарный протокол",
    description: "Какое блюдо мама начинает готовить ПЕРВЫМ за 3 дня до Нового года?",
    options: ["Оливье", "Селёдку под шубой", "Холодец", "Мандарины"],
    correct: 0,
    successMessage: "Кулинарный протокол восстановлен."
  },
  {
    type: "action",
    title: "Командная синхронизация",
    description: "⚡ Встаньте в круг и сделайте одновременно: хлопок над головой + поворот на 90° + крикните «О-О-О!»",
    successMessage: "Синхронизация завершена. Все пользователи в сети."
  },
  {
    type: "quiz",
    title: "Анализ социальных паттернов",
    description: "Кто сказал в 2026 году: «В следующий раз я всё подготовлю заранее!»?",
    options: ["Мама", "Папа", "Брат", "Сестра"],
    correct: 0,
    successMessage: "Паттерны проанализированы. Предсказание: повторится."
  },
  {
    type: "physical",
    title: "Поиск главного ключа",
    description: "🔑 Финальный ключ спрятан в квартире. Подсказка: там, где хранятся самые тёплые воспоминания (фотоальбом / под ёлку / коробка с игрушками).",
    successMessage: "Главный ключ найден! Остался последний модуль."
  },
  {
    type: "quiz",
    title: "Финальная калибровка",
    description: "Кто в этой семье самый лучший, добрый и любимый?",
    options: ["Мама", "Папа", "Брат", "Сестра", "Все сразу ❤️"],
    correct: 4,
    successMessage: "Калибровка завершена. Истина установлена."
  }
];

let quests = [];
let currentQuestIndex = 0;
let solvedCount = 0;

// Пытаемся загрузить data.json; если не вышло — берём запасные задания
fetch('data.json')
  .then(response => {
    if (!response.ok) throw new Error('Файл data.json не найден');
    return response.json();
  })
  .then(data => {
    quests = data.quests;
    showStartScreen();
  })
  .catch(err => {
    console.warn('Использую встроенные задания:', err.message);
    quests = DEFAULT_QUESTS;
    showStartScreen();
  });

function showStartScreen() {
  const screen = document.getElementById('screen');
  screen.innerHTML = `
    <div class="module-title">🚨 Аварийное сообщение</div>
    <div class="module-description">
      <p><strong>От:</strong> Игорь Петрович (преподаватель)</p>
      <p><strong>Кому:</strong> Юлия</p><br>
      <p>«Юлия! Ваш сайт недоделан, у вас не хватает важного элемента — кода! Из-за этого сайт целиком сломался. У вас не только не будет зачёта, к вам теперь и Новый год не придёт!»</p><br>
      <p>«Даю вам время всё исправить. Восстановите 8 повреждённых модулей.»</p>
    </div>
    <button class="action-btn" onclick="startQuest()">▶ Начать восстановление</button>
  `;
}

function startQuest() {
  currentQuestIndex = 0;
  showCurrentQuest();
}

function showCurrentQuest() {
  if (currentQuestIndex >= quests.length) {
    showFinalScreen();
    return;
  }
  const quest = quests[currentQuestIndex];
  const screen = document.getElementById('screen');
  let content = '';
  if (quest.type === 'quiz') {
    let optionsHtml = quest.options.map((opt, idx) =>
      `<button class="option-btn" onclick="checkAnswer(${idx})">${opt}</button>`
    ).join('');
    content = `
      <div class="module-title">Модуль ${currentQuestIndex + 1}: ${quest.title}</div>
      <div class="module-description">${quest.description}</div>
      <div class="options">${optionsHtml}</div>
    `;
  } else if (quest.type === 'physical') {
    content = `
      <div class="module-title">Модуль ${currentQuestIndex + 1}: ${quest.title}</div>
      <div class="module-description">${quest.description}</div>
      <button class="action-btn" onclick="completePhysical()">✅ Я нашёл(ла)!</button>
    `;
  } else if (quest.type === 'action') {
    content = `
      <div class="module-title">Модуль ${currentQuestIndex + 1}: ${quest.title}</div>
      <div class="module-description">${quest.description}</div>
      <button class="action-btn" onclick="completePhysical()">✅ Выполнено!</button>
    `;
  }
  screen.innerHTML = content;
}

function checkAnswer(selectedIdx) {
  const quest = quests[currentQuestIndex];
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach(btn => btn.disabled = true);
  if (selectedIdx === quest.correct) {
    buttons[selectedIdx].classList.add('correct');
    setTimeout(() => showSuccessScreen(quest.successMessage), 800);
  } else {
    buttons[selectedIdx].classList.add('wrong');
    setTimeout(() => {
      buttons.forEach(btn => { btn.classList.remove('wrong'); btn.disabled = false; });
    }, 1000);
  }
}

function completePhysical() {
  showSuccessScreen(quests[currentQuestIndex].successMessage);
}

function showSuccessScreen(message) {
  solvedCount++;
  const percent = Math.round((solvedCount / quests.length) * 100);
  document.getElementById('progressFill').style.width = percent + '%';
  document.getElementById('progressText').textContent = percent + '%';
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

function updateVisualStage() {
  const body = document.body;
  for (let i = 0; i <= 8; i++) body.classList.remove(`broken-stage-${i}`);
  body.classList.add(`broken-stage-${solvedCount}`);
}

function nextQuest() {
  currentQuestIndex++;
  showCurrentQuest();
}

function showFinalScreen() {
  const screen = document.getElementById('screen');
  screen.innerHTML = `
    <div class="final-screen">
      <div class="final-tree">🎄</div>
      <div class="final-title">СИСТЕМА ВОССТАНОВЛЕНА!</div>
      <div class="final-message">
        <p>Все модули работают.</p>
        <p>Новогодний протокол активирован.</p>
        <p>Зачёт поставлен автоматически 😉</p><br>
        <p><strong>С Наступающим Новым Годом!</strong></p><br>
        <p style="font-size: 14px; color: #888;">С любовью, ваша Юлия ❤️</p>
      </div>
    </div>
  `;
}
