const DEFAULT_QUESTS = [
  {type:"quiz",title:"Идентификация пользователей",description:"Система должна убедиться, что доступ имеют правильные люди. Кто увидел на улице крысу, которая шла к адвокату?",options:["Мама","Папа","Аня","Саша","Юля"],correct:3,successPhoto:"https://sun9-8.vkuserphoto.ru/s/v1/ig2/JSmjRYz0xKzN2-UspSLqPQiwv8Qjzpj7HOcwe16SmKFxe6tq2S0fEReAcWRCN3l7_dt-JokVbyE7BxzPRCJ7xZm6.jpg?quality=95&as=32x43,48x64,72x96,108x143,160x213,240x319,360x478,480x638,540x717,640x850,720x957,1080x1435,1280x1700,1440x1913,1927x2560&from=bu&cs=1927x0",successMessage:"Пользователи идентифицированы. Доступ разрешён."},
  {type:"quantor",title:"Логический сбой",description:"Алгоритм распределения новогодних дел дал сбой. Восстанови истину по аксиомам:\n\n1. ∀x ∈ {Ёлка, Ужин, Подарки}, ∃y ∈ {Мама, Папа, Дети} — каждое дело поручено кому-то\n2. ¬(∃y, ∀x) — никто не делает всё в одиночку\n3. Мама ≠ Подарки\n4. Папа уже взял Ужин\n\nВопрос: кто наряжает Ёлку?",options:["Только Мама","Только Дети","Мама и Дети вместе","Невозможно определить"],correct:2,successMessage:"Логический модуль восстановлен. Алгоритм работает корректно."},
  {type:"photo",title:"База данных воспоминаний",description:"Система закрыла одно семейное фото. Обсудите вслух — что это за фото и в каком году оно сделано — и выберите ответ. После верного ответа фото «раскодируется».",photoUrl:"https://static.vecteezy.com/system/resources/thumbnails/044/755/631/small_2x/censor-checkered-texture-pixel-mosaic-pattern-blur-effect-hiding-text-image-or-another-forbidden-prohibited-or-privacy-content-adult-only-or-parenting-control-concep-vector.jpg",photoUrlFull:"https://avatars.mds.yandex.net/i?id=c2c513164f8ef254e7c3e146aed02fa0_l-5351536-images-thumbs&n=13",options:["Отпуск на море, 2023","Новый год всей семьёй, 2026","День рождения, 2024","Прогулка в парке, 2025"],correct:1,successMessage:"Воспоминания восстановлены. Фото загружено в полном качестве."},
  {type:"video",title:"Восстановление видео-архива",description:"Видео прервалось на самом интересном месте! Посмотрите фрагмент и угадайте, что было дальше.",videoUrl:"https://www.w3schools.com/html/mov_bbb.mp4",stopAt:3,options:["Папа сказал тост","Мама принесла торт","Брат включил музыку","Сестра сделала фото"],correct:0,successMessage:"Видео-архив восстановлен. Фрагмент воспроизведён полностью."},
  {type:"physical",title:"Поиск резервного сервера",description:"🔍 Резервный сервер физически повреждён. Найдите его в квартире. Подсказка: там, где «холодная энергия» (морозилка).",successMessage:"Резервный сервер подключён. Прогресс: 50%."},
  {type:"quiz",title:"Кулинарный протокол",description:"Какое блюдо мама начинает готовить ПЕРВЫМ за 3 дня до Нового года?",options:["Оливье","Селёдку под шубой","Холодец","Мандарины"],correct:0,successMessage:"Кулинарный протокол восстановлен."},
  {type:"action",title:"Командная синхронизация",description:"⚡ Встаньте в круг и сделайте одновременно: хлопок над головой + поворот на 90° + крикните «О-О-О!»",successMessage:"Синхронизация завершена. Все пользователи в сети."},
  {type:"physical",title:"Поиск главного ключа",description:"🔑 Финальный ключ спрятан в квартире. Подсказка: там, где хранятся самые тёплые воспоминания (фотоальбом / под ёлку / коробка с игрушками).",successMessage:"Главный ключ найден! Остался последний модуль."}
];

let quests = [];
let currentQuestIndex = 0;
let solvedCount = 0;
const ERROR_IDS = ['error1','error2','error3','error4','error5','error6','error7','error8'];
let currentVideo = null;

function nl(s){ return String(s).replace(/\n/g,'<br>'); }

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
      <p>«Даю вам время всё исправить. Восстановите повреждённые модули.»</p>
    </div>
    <button class="action-btn" onclick="startQuest()">▶ Начать восстановление</button>`;
}

function startQuest(){ currentQuestIndex=0; showCurrentQuest(); }

function showCurrentQuest(){
  if(currentQuestIndex>=quests.length){ showFinalScreen(); return; }
  const q=quests[currentQuestIndex];
  const screen=document.getElementById('screen');
  let c='';

  if(q.type==='quiz'){
    const opts=q.options.map((o,i)=>`<button class="option-btn" onclick="checkAnswer(${i})">${o}</button>`).join('');
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div><div class="module-description">${nl(q.description)}</div><div class="options">${opts}</div>`;
  }
  else if(q.type==='quantor'){
    const opts=q.options.map((o,i)=>`<button class="option-btn" onclick="checkAnswer(${i})">${o}</button>`).join('');
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div><div class="quantor-text">${nl(q.description)}</div><div class="options">${opts}</div>`;
  }
  else if(q.type==='photo'){
    const opts=q.options.map((o,i)=>`<button class="option-btn" onclick="checkAnswer(${i})">${o}</button>`).join('');
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div>
       <div class="module-description">${nl(q.description)}</div>
       <div class="photo-container"><img id="questPhoto" class="pixelated" src="${q.photoUrl}" alt="Закрытое фото"></div>
       <div class="options">${opts}</div>`;
  }
  else if(q.type==='video'){
    const opts=q.options.map((o,i)=>`<button class="option-btn" onclick="checkAnswer(${i})">${o}</button>`).join('');
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div>
       <div class="module-description">${nl(q.description)}</div>
       <div class="video-container"><video id="questVideo" controls playsinline><source src="${q.videoUrl}" type="video/mp4">Ваш браузер не поддерживает видео.</video></div>
       <div class="options">${opts}</div>`;
    setTimeout(()=>setupVideo(q.stopAt), 500);
  }
  else if(q.type==='physical'){
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div><div class="module-description">${nl(q.description)}</div><button class="action-btn" onclick="completePhysical()">✅ Я нашёл(ла)!</button>`;
  }
  else if(q.type==='action'){
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div><div class="module-description">${nl(q.description)}</div><button class="action-btn" onclick="completePhysical()">✅ Выполнено!</button>`;
  }

  screen.innerHTML=c;
}

function setupVideo(stopAt){
  const video=document.getElementById('questVideo');
  if(video){
    currentVideo=video;
    video.addEventListener('timeupdate', function(){
      if(video.currentTime>=stopAt){ video.pause(); video.currentTime=stopAt; }
    });
  }
}

function checkAnswer(i){
  const q=quests[currentQuestIndex];
  const btns=document.querySelectorAll('.option-btn');
  btns.forEach(b=>b.disabled=true);
  if(i===q.correct){
    btns[i].classList.add('correct');
    if(q.type==='photo') revealPhoto(q.photoUrlFull);
    if(q.type==='video' && currentVideo) currentVideo.play();
    setTimeout(()=>showSuccessScreen(q), 1500);
  } else {
    btns[i].classList.add('wrong');
    setTimeout(()=>{btns.forEach(b=>{b.classList.remove('wrong');b.disabled=false;});}, 1000);
  }
}

function revealPhoto(fullUrl){
  const img=document.getElementById('questPhoto');
  if(img){ img.src=fullUrl; img.classList.remove('pixelated'); img.classList.add('revealed'); }
}

function completePhysical(){ showSuccessScreen(quests[currentQuestIndex]); }

function showSuccessScreen(q){
  solvedCount++;
  const pct=Math.round((solvedCount/quests.length)*100);
  document.getElementById('progressFill').style.width=pct+'%';
  document.getElementById('progressText').textContent=pct+'%';
  updateVisualStage();

  const photoHtml = q.successPhoto
    ? `<div class="success-photo-container"><img class="success-photo" src="${q.successPhoto}" alt="Награда"></div>`
    : '';

  document.getElementById('screen').innerHTML=`
    <div class="success-screen">
      <div class="success-icon">✅</div>
      <div class="success-title">МОДУЛЬ ВОССТАНОВЛЕН!</div>
      ${photoHtml}
      <div class="success-message">${q.successMessage}</div>
      <div class="hint">Прогресс: ${solvedCount} из ${quests.length}</div>
      <button class="action-btn" onclick="nextQuest()">▶ Следующий модуль</button>
    </div>`;
}

function updateVisualStage(){
  const body=document.body;
  for(let i=0;i<=8;i++) body.classList.remove('broken-stage-'+i);
  body.classList.add('broken-stage-'+solvedCount);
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
