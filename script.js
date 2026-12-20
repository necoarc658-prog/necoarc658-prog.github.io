const DEFAULT_QUESTS = [
  {type:"multi-quiz",title:"Идентификация пользователей",description:"Система должна убедиться, что доступ имеют правильные люди.",questions:[{description:"Кто увидел на улице крысу, которая шла к адвокату?",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:3,successPhoto:"https://sun9-8.vkuserphoto.ru/s/v1/ig2/JSmjRYz0xKzN2-UspSLqPQiwv8Qjzpj7HOcwe16SmKFxe6tq2S0fEReAcWRCN3l7_dt-JokVbyE7BxzPRCJ7xZm6.jpg?quality=95&as=32x43,48x64,72x96,108x143,160x213,240x319,360x478,480x638,540x717,640x850,720x957,1080x1435,1280x1700,1440x1913,1927x2560&from=bu&cs=1927x0"},{description:"Кто держал на руке Заслуженного артиста России?",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:4,successPhoto:"https://sun9-39.vkuserphoto.ru/s/v1/ig2/JPkeMMXU7lgcOn2NgXOQT_xCCkOryorARv-kpcl3O3CHw120FxqahUlDwS8jnXtWQa4PiAJWb5WLkTP57U9B-4TWHH3Nzw.jpg?quality=95&as=32x46,48x69,72x104,108x156,160x231,240x347,360x520,480x693,540x780,640x924,720x1040,1080x1559,1280x1848,1440x2079,1773x2560&from=bu&u=5pmeOmmeC_Y_ud2gmfaLgMVs5sxgLUAKKS-aDrqmSSI&cs=1773x0"},{description:"На данном фото представлена обычная межрайонная больница г.Саяногорск в 2067 году. Кто спроектировал это здание?",photo:"https://sun9-84.vkuserphoto.ru/s/v1/ig2/PgCZQmiRY3rZggCul4r9jDDYPaemsuSX3Yf74Rpiay8RE3hg-GrsR08nb3hwExgH8kfyCxmJBW7-pkuSKCKgciQC.jpg?quality=95&as=32x22,48x33,72x49,108x74,160x110,240x165,360x248,480x330,540x371,640x440,720x495,1080x743,1280x880,1440x990,2234x1536&from=bu&u=DVL6qRGngejNcN2CirwZ_prpbw0Dj8LsKtVtjnUigPU&cs=2234x0",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:2,successPhoto:"https://sun9-63.vkuserphoto.ru/s/v1/ig2/6g-U9W0qPIMHF2OREdNGLzRmySAOiArb_d3m6VXQCAcGnjkgiylxyzIRrgMTue7rD9j9tIdBewPymjG3z6r2tmZpd_pmdQ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x106,240x159,360x239,480x318,540x358,640x424,720x477,1080x716,1280x848,1440x955,2560x1697&from=bu&u=uPRFedDcmzzfhVpZVSkPSMhhRRBvsFewhEfA91C83Ww&cs=2560x0"},{description:"15 февраля в семейный чат была отправлена фотография засушенных злых рыбок. Кто отправил это фото?",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:0,successPhoto:"https://sun9-2.vkuserphoto.ru/s/v1/ig2/bQ_Uru0-6oI7pnCXqfXL1AN5WmlFEkNyvqdA7ZF4bYjG_r457w5uBhg1lj1mVxYwZJdgui4CBrQOgd1OD3ZlTlVz.jpg?quality=95&as=32x37,48x55,72x82,108x123,160x183,240x274,360x411,480x548,540x617,640x731,720x822,825x942&from=bu&u=bvYotq8nUJj3H4XyA4Rp94j2avV8ZCEBMuEMm_ZWQV8&cs=825x0"}],successMessage:"Пользователи идентифицированы. Доступ разрешён."},
  {type:"quantor",title:"Логический сбой",description:"Алгоритм распределения новогодних дел дал сбой. Восстанови истину по аксиомам:\n\n1. ∀x ∈ {Ёлка, Ужин, Подарки}, ∃y ∈ {Мама, Папа, Дети} — каждое дело поручено кому-то\n2. ¬(∃y, ∀x) — никто не делает всё в одиночку\n3. Мама ≠ Подарки\n4. Папа уже взял Ужин\n\nВопрос: кто наряжает Ёлку?",options:["Только Мама","Только Дети","Мама и Дети вместе","Невозможно определить"],correct:2,successMessage:"Логический модуль восстановлен. Алгоритм работает корректно."},
  {type:"quantor",title:"Подарочный алгоритм",description:"Система перепутала распределение подарков. Восстанови истину по аксиомам:\n\n1. ∀x ∈ {Мама, Папа, Брат, Сестра}, ∃y ∈ {Книга, Игра, Косметика, Гаджет} — каждый получает ровно один подарок\n2. Мама ≠ Гаджет\n3. Брат = Игра\n4. Сестра = Косметика\n5. Папа ≠ Книга\n\nВопрос: что получает Мама?",options:["Книгу","Игру","Косметику","Гаджет"],correct:0,successMessage:"Подарочный алгоритм восстановлен. Все получат то, что хотели."},
  {type:"quantor",title:"Протокол курантов",description:"Система потеряла данные о новогодней традиции. Восстанови, кто что делает в момент курантов:\n\n1. ∀x ∈ {Мама, Папа, Брат, Сестра}, ∃y ∈ {Целуется, Загадывает желание, Пьёт шампанское, Смотрит на ёлку} — каждый делает ровно одно\n2. Мама не пьёт шампанское\n3. Папа не целуется\n4. Брат не загадывает желание\n5. Сестра смотрит на ёлку\n6. Мама ≠ Загадывает желание\n\nВопрос: что делает Мама?",options:["Целуется","Загадывает желание","Пьёт шампанское","Смотрит на ёлку"],correct:0,successMessage:"Протокол курантов восстановлен. Традиция сохранена."},
  {type:"quantor",title:"Новогодние обещания",description:"Система анализирует новогодние обещания семьи. Определи, кто что обещает:\n\n1. ∀x ∈ {Мама, Папа, Брат, Сестра}, ∃y ∈ {Бросить курить, Начать бегать, Выучить язык, Сесть на диету} — каждый даёт ровно одно обещание\n2. Мама ≠ Бросить курить\n3. Папа уже бросил курить в прошлом году\n4. Брат ≠ Выучить язык\n5. Сестра = Сесть на диету\n6. Мама ≠ Начать бегать\n\nВопрос: что обещает Мама?",options:["Бросить курить","Начать бегать","Выучить язык","Сесть на диету"],correct:2,successMessage:"Обещания зафиксированы. Посмотрим, кто их выполнит к следующему году!"},
  {type:"quantor",title:"Ёлочный декор",description:"Система забыла, кто какие игрушки вешает. Восстанови распределение:\n\n1. ∀x ∈ {Верх, Середина, Низ}, ∃y ∈ {Звезда, Шары, Гирлянда} — на каждом уровне ровно один тип украшений\n2. Звезда ≠ Низ\n3. Шары ≠ Верх\n4. Гирлянда ≠ Середина\n5. Звезда всегда наверху (традиция!)\n\nВопрос: что висит внизу?",options:["Звезду","Шары","Гирлянду","Всё сразу"],correct:2,successMessage:"Ёлочный декор восстановлен. Ёлка засияла!"},
  {type:"photo",title:"База данных воспоминаний",description:"Система закрыла одно семейное фото. Обсудите вслух — что это за фото и в каком году оно сделано — и выберите ответ. После верного ответа фото «раскодируется».",photoUrl:"https://static.vecteezy.com/system/resources/thumbnails/044/755/631/small_2x/censor-checkered-texture-pixel-mosaic-pattern-blur-effect-hiding-text-image-or-another-forbidden-prohibited-or-privacy-content-adult-only-or-parenting-control-concep-vector.jpg",photoUrlFull:"https://avatars.mds.yandex.net/i?id=c2c513164f8ef254e7c3e146aed02fa0_l-5351536-images-thumbs&n=13",options:["Отпуск на море, 2023","Новый год всей семьёй, 2026","День рождения, 2024","Прогулка в парке, 2025"],correct:1,successMessage:"Воспоминания восстановлены. Фото загружено в полном качестве."},
  {type:"video",title:"Восстановление видео-архива",description:"Видео прервалось на самом интересном месте! Посмотрите фрагмент и угадайте, что было дальше.",videoUrl:"https://www.w3schools.com/html/mov_bbb.mp4",stopAt:3,options:["Папа сказал тост","Мама принесла торт","Брат включил музыку","Сестра сделала фото"],correct:0,successMessage:"Видео-архив восстановлен. Фрагмент воспроизведён полностью."},
  {type:"physical",title:"Поиск резервного сервера",description:"🔍 Резервный сервер физически повреждён. Найдите его в квартире. Подсказка: там, где «холодная энергия» (морозилка).",successMessage:"Резервный сервер подключён. Прогресс: 50%."},
  {type:"quiz",title:"Кулинарный протокол",description:"Какое блюдо мама начинает готовить ПЕРВЫМ за 3 дня до Нового года?",options:["Оливье","Селёдку под шубой","Холодец","Мандарины"],correct:0,successMessage:"Кулинарный протокол восстановлен."},
  {type:"action",title:"Командная синхронизация",description:"⚡ Встаньте в круг и сделайте одновременно: хлопок над головой + поворот на 90° + крикните «О-О-О!»",successMessage:"Синхронизация завершена. Все пользователи в сети."},
  {type:"physical",title:"Поиск главного ключа",description:"🔑 Финальный ключ спрятан в квартире. Подсказка: там, где хранятся самые тёплые воспоминания (фотоальбом / под ёлку / коробка с игрушками).",successMessage:"Главный ключ найден! Остался последний модуль."}
];

let quests = [];
let currentQuestIndex = 0;
let currentQuestionIndex = 0;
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
      <p>«Даю вам время всё исправить. Восстановите ${DEFAULT_QUESTS.length} повреждённых модулей.»</p>
    </div>
    <button class="action-btn" onclick="startQuest()">▶ Начать восстановление</button>`;
}

function startQuest(){ currentQuestIndex=0; currentQuestionIndex=0; showCurrentQuest(); }

function showCurrentQuest(){
  if(currentQuestIndex>=quests.length){ showFinalScreen(); return; }
  const q=quests[currentQuestIndex];
  const screen=document.getElementById('screen');
  let c='';

  if(q.type==='multi-quiz'){
    const qq=q.questions[currentQuestionIndex];
    const opts=qq.options.map((o,i)=>`<button class="option-btn" onclick="checkMultiAnswer(${i})">${o}</button>`).join('');
    const photoHtml = qq.photo ? `<div class="question-photo-container"><img class="question-photo" src="${qq.photo}" alt="Фото к вопросу"></div>` : '';
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title} (${currentQuestionIndex+1}/${q.questions.length})</div>
       <div class="module-description">${q.description}</div>
       <div class="question-description">${nl(qq.description)}</div>
       ${photoHtml}
       <div class="options">${opts}</div>`;
  }
  else if(q.type==='quiz'){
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

function checkMultiAnswer(i){
  const q=quests[currentQuestIndex];
  const qq=q.questions[currentQuestionIndex];
  const btns=document.querySelectorAll('.option-btn');
  btns.forEach(b=>b.disabled=true);
  if(i===qq.correct){
    btns[i].classList.add('correct');
    setTimeout(()=>showMultiSuccess(qq), 1000);
  } else {
    btns[i].classList.add('wrong');
    setTimeout(()=>{btns.forEach(b=>{b.classList.remove('wrong');b.disabled=false;});}, 1000);
  }
}

function showMultiSuccess(qq){
  const photoHtml = qq.successPhoto
    ? `<div class="success-photo-container"><img class="success-photo" src="${qq.successPhoto}" alt="Награда"></div>`
    : '';
  document.getElementById('screen').innerHTML=`
    <div class="success-screen">
      <div class="success-icon">✅</div>
      <div class="success-title">ВЕРНО!</div>
      ${photoHtml}
      <button class="action-btn" onclick="nextMultiQuestion()">▶ Следующий вопрос</button>
    </div>`;
}

function nextMultiQuestion(){
  const q=quests[currentQuestIndex];
  currentQuestionIndex++;
  if(currentQuestionIndex>=q.questions.length){
    showModuleSuccess(q);
  } else {
    showCurrentQuest();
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
    setTimeout(()=>showModuleSuccess(q), 1500);
  } else {
    btns[i].classList.add('wrong');
    setTimeout(()=>{btns.forEach(b=>{b.classList.remove('wrong');b.disabled=false;});}, 1000);
  }
}

function revealPhoto(fullUrl){
  const img=document.getElementById('questPhoto');
  if(img){
    img.style.transition='opacity 0.8s ease';
    img.style.opacity='0';
    setTimeout(()=>{
      img.src=fullUrl;
      img.classList.remove('pixelated');
      img.classList.add('revealed');
      img.style.opacity='1';
    }, 800);
  }
}

function completePhysical(){ showModuleSuccess(quests[currentQuestIndex]); }

function showModuleSuccess(q){
  solvedCount++;
  const pct=Math.round((solvedCount/quests.length)*100);
  document.getElementById('progressFill').style.width=pct+'%';
  document.getElementById('progressText').textContent=pct+'%';
  updateVisualStage();
  triggerFlash();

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

function triggerFlash(){
  const flash=document.createElement('div');
  flash.className='flash-overlay';
  document.body.appendChild(flash);
  setTimeout(()=>flash.remove(), 600);
}

function updateVisualStage(){
  const body=document.body;
  for(let i=0;i<=8;i++) body.classList.remove('broken-stage-'+i);
  body.classList.add('broken-stage-'+Math.min(solvedCount, 8));
  for(let i=0;i<solvedCount && i<ERROR_IDS.length;i++){
    const el=document.getElementById(ERROR_IDS[i]);
    if(el && !el.classList.contains('shattered')){
      el.classList.add('shattered');
      setTimeout(()=>el.style.display='none', 1000);
    }
  }
  updateSnowflakes();
  updateGarland();
}

function updateSnowflakes(){
  const flakes=document.querySelectorAll('.snowflake');
  const activeCount=Math.min(solvedCount*2, flakes.length);
  for(let i=0;i<flakes.length;i++){
    if(i<activeCount){
      flakes[i].classList.add('active');
      flakes[i].style.opacity='1';
    }
  }
}

function updateGarland(){
  const g=document.querySelector('.garland');
  if(g){
    const intensity=Math.min(solvedCount/8, 1);
    g.style.opacity=intensity;
    g.style.filter=`brightness(${0.5+intensity*0.5})`;
  }
}

function nextQuest(){ currentQuestIndex++; currentQuestionIndex=0; showCurrentQuest(); }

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
