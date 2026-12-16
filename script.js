const DEFAULT_QUESTS = [
  {type:"quiz",title:"Идентификация пользователей",description:"Система должна убедиться, что доступ имеют правильные люди. Кто в нашей семье в этом году сказал: «Я больше никогда не буду это делать!»?",options:["Мама","Папа","Брат","Сестра"],correct:0,successMessage:"Пользователи идентифицированы. Доступ разрешён."},
  {type:"quiz",title:"База данных воспоминаний",description:"Система потеряла семейные фото. В каком году мы были на море и забыли крем от загара?",options:["2018","2020","2022","2024"],correct:2,successMessage:"Воспоминания восстановлены."},
  {type:"physical",title:"Поиск резервного сервера",description:"🔍 Резервный сервер физически повреждён. Найдите его в квартире. Подсказка: там, где «холодная энергия» (морозилка).",successMessage:"Резервный сервер подключён. Прогресс: 50%."},
  {type:"quiz",title:"Кулинарный протокол",description:"Какое блюдо мама начинает готовить ПЕРВЫМ за 3 дня до Нового года?",options:["Оливье","Селёдку под шубой","Холодец","Мандарины"],correct:0,successMessage:"Кулинарный протокол восстановлен."},
  {type:"action",title:"Командная синхронизация",description:"⚡ Встаньте в круг и сделайте одновременно: хлопок над головой + поворот на 90° + крикните «О-О-О!»",successMessage:"Синхронизация завершена. Все пользователи в сети."},
  {type:"quiz",title:"Анализ социальных паттернов",description:"Кто сказал в 2026 году: «В следующий раз я всё подготовлю заранее!»?",options:["Мама","Папа","Брат","Сестра"],correct:0,successMessage:"Паттерны проанализированы. Предсказание: повторится."},
  {type:"physical",title:"Поиск главного ключа",description:"🔑 Финальный ключ спрятан в квартире. Подсказка: там, где хранятся самые тёплые воспоминания (фотоальбом / под ёлку / коробка с игрушками).",successMessage:"Главный ключ найден! Остался последний модуль."},
  {type:"quiz",title:"Финальная калибровка",description:"Кто в этой семье самый лучший, добрый и любимый?",options:["Мама","Папа","Брат","Сестра","Все сразу ❤️"],correct:4,successMessage:"Калибровка завершена. Истина установлена."}
];

let quests = [];
let currentQuestIndex = 0;
let solvedCount = 0;
const ERROR_IDS = ['error1','error2','error3','error4','error5','error6','error7','error8'];

fetch('data.json')
  .then(r => { if(!r.ok) throw new Error('no file'); return r.json(); })
  .then(d => { quests = d.quests; showStartScreen(); })
  .catch(() => { quests = DEFAULT_QUESTS; showStartScreen(); });

function showStartScreen(){
  document.getElementById('screen').innerHTML = `
    <div class="module-title">🚨 Аварийное сообщение</div>
    <div class="module-description">
      <p><strong>От:</strong> Игорь Петрович (преподаватель)</p>
      <p><strong>Кому:</strong> Юлия</p><br>
      <p>«Юлия! Ваш сайт недоделан, у вас не хватает важного элемента — кода! Из-за этого сайт целиком сломался. У вас не только не будет зачёта, к вам теперь и Новый год не придёт!»</p><br>
      <p>«Даю вам время всё исправить. Восстановите 8 повреждённых модулей.»</p>
    </div>
    <button class="action-btn" onclick="startQuest()">▶ Начать восстановление</button>`;
}
function startQuest(){ currentQuestIndex=0; showCurrentQuest(); }
function showCurrentQuest(){
  if(currentQuestIndex>=quests.length){ showFinalScreen(); return; }
  const q=quests[currentQuestIndex]; let c='';
  if(q.type==='quiz'){
    const opts=q.options.map((o,i)=>`<button class="option-btn" onclick="checkAnswer(${i})">${o}</button>`).join('');
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div><div class="module-description">${q.description}</div><div class="options">${opts}</div>`;
  } else if(q.type==='physical'){
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div><div class="module-description">${q.description}</div><button class="action-btn" onclick="completePhysical()">✅ Я нашёл(ла)!</button>`;
  } else {
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div><div class="module-description">${q.description}</div><button class="action-btn" onclick="completePhysical()">✅ Выполнено!</button>`;
  }
  document.getElementById('screen').innerHTML=c;
}
function checkAnswer(i){
  const q=quests[currentQuestIndex]; const btns=document.querySelectorAll('.option-btn');
  btns.forEach(b=>b.disabled=true);
  if(i===q.correct){ btns[i].classList.add('correct'); setTimeout(()=>showSuccessScreen(q.successMessage),800); }
  else { btns[i].classList.add('wrong'); setTimeout(()=>{btns.forEach(b=>{b.classList.remove('wrong');b.disabled=false;});},1000); }
}
function completePhysical(){ showSuccessScreen(quests[currentQuestIndex].successMessage); }
function showSuccessScreen(msg){
  solvedCount++;
  const pct=Math.round((solvedCount/quests.length)*100);
  document.getElementById('progressFill').style.width=pct+'%';
  document.getElementById('progressText').textContent=pct+'%';
  updateVisualStage();
  document.getElementById('screen').innerHTML=`
    <div class="success-screen"><div class="success-icon">✅</div>
    <div class="success-title">МОДУЛЬ ВОССТАНОВЛЕН!</div>
    <div class="success-message">${msg}</div>
    <div class="hint">Прогресс: ${solvedCount} из ${quests.length}</div>
    <button class="action-btn" onclick="nextQuest()">▶ Следующий модуль</button></div>`;
}
function updateVisualStage(){
  const body=document.body;
  for(let i=0;i<=8;i++) body.classList.remove('broken-stage-'+i);
  body.classList.add('broken-stage-'+solvedCount);
  // надёжно прячем красные надписи по одной (не зависит от кэша CSS)
  for(let i=0;i<solvedCount && i<ERROR_IDS.length;i++){
    const el=document.getElementById(ERROR_IDS[i]); if(el) el.style.display='none';
  }
}
function nextQuest(){ currentQuestIndex++; showCurrentQuest(); }
function showFinalScreen(){
  const body=document.body;
  body.classList.add('celebration');
  body.style.setProperty('background','linear-gradient(160deg,#0f3d2e 0%,#5a1414 60%,#7b1e1e 100%)','important');
  const sc=document.querySelector('.scanlines'); if(sc) sc.style.display='none';
  document.querySelectorAll('.error-msg').forEach(e=>e.style.display='none');
  const scr=document.querySelector('.screen'); if(scr){scr.style.setProperty('background','rgba(255,255,255,.06)','important');scr.style.setProperty('border-color','#ffd700','important');scr.style.setProperty('box-shadow','0 0 40px rgba(255,215,0,.35)','important');}
  const wl=document.querySelector('.warning-label'); if(wl){wl.textContent='🎄 СИСТЕМА ВОССТАНОВЛЕНА 🎄';wl.style.setProperty('color','#ffd700','important');wl.style.animation='none';}
  const pl=document.querySelector('.progress-label'); if(pl) pl.textContent='Новогодний протокол активирован:';
  const g=document.querySelector('.garland'); if(g) g.style.opacity='1';
  document.querySelectorAll('.snowflake').forEach(s=>s.style.opacity='1');
  document.getElementById('screen').innerHTML=`
    <div class="final-screen">
      <div class="final-tree">🎄</div>
      <div class="final-title">С НОВЫМ ГОДОМ!</div>
      <div class="final-message">
        <p>Все модули восстановлены.</p>
        <p>Новогодний протокол активирован.</p>
        <p>Зачёт поставлен автоматически 😉</p><br>
        <p>Самое главное — вы рядом. А это лучший подарок.</p><br>
        <p style="font-size:14px;color:#ffd700;">С любовью, ваша Юлия ❤️</p>
      </div>
    </div>`;
}
