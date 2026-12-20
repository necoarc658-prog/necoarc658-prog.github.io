const DEFAULT_QUESTS = [
  {type:"multi-quiz",title:"Идентификация пользователей",description:"Система должна убедиться, что доступ имеют правильные люди.",questions:[
    {description:"Кто увидел на улице крысу, которая шла к адвокату?",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:3,successPhoto:"https://sun9-8.vkuserphoto.ru/s/v1/ig2/JSmjRYz0xKzN2-UspSLqPQiwv8Qjzpj7HOcwe16SmKFxe6tq2S0fEReAcWRCN3l7_dt-JokVbyE7BxzPRCJ7xZm6.jpg?quality=95&as=32x43,48x64,72x96,108x143,160x213,240x319,360x478,480x638,540x717,640x850,720x957,1080x1435,1280x1700,1440x1913,1927x2560&from=bu&cs=1927x0"},
    {description:"Кто держал на руке Заслуженного артиста России?",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:4,successPhoto:"https://sun9-39.vkuserphoto.ru/s/v1/ig2/JPkeMMXU7lgcOn2NgXOQT_xCCkOryorARv-kpcl3O3CHw120FxqahUlDwS8jnXtWQa4PiAJWb5WLkTP57U9B-4TWHH3Nzw.jpg?quality=95&as=32x46,48x69,72x104,108x156,160x231,240x347,360x520,480x693,540x780,640x924,720x1040,1080x1559,1280x1848,1440x2079,1773x2560&from=bu&u=5pmeOmmeC_Y_ud2gmfaLgMVs5sxgLUAKKS-aDrqmSSI&cs=1773x0"},
    {description:"На данном фото представлена обычная межрайонная больница г. Саяногорск в 2067 году. Кто спроектировал это здание?",photo:"https://sun9-84.vkuserphoto.ru/s/v1/ig2/PgCZQmiRY3rZggCul4r9jDDYPaemsuSX3Yf74Rpiay8RE3hg-GrsR08nb3hwExgH8kfyCxmJBW7-pkuSKCKgciQC.jpg?quality=95&as=32x22,48x33,72x49,108x74,160x110,240x165,360x248,480x330,540x371,640x440,720x495,1080x743,1280x880,1440x990,2234x1536&from=bu&u=DVL6qRGngejNcN2CirwZ_prpbw0Dj8LsKtVtjnUigPU&cs=2234x0",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:2,successPhoto:"https://sun9-63.vkuserphoto.ru/s/v1/ig2/6g-U9W0qPIMHF2OREdNGLzRmySAOiArb_d3m6VXQCAcGnjkgiylxyzIRrgMTue7rD9j9tIdBewPymjG3z6r2tmZpd_pmdQ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x106,240x159,360x239,480x318,540x358,640x424,720x477,1080x716,1280x848,1440x955,2560x1697&from=bu&u=uPRFedDcmzzfhVpZVSkPSMhhRRBvsFewhEfA91C83Ww&cs=2560x0"},
    {description:"15 февраля в семейный чат была отправлена фотография засушенных злых рыбок. Кто отправил это фото?",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:0,successPhoto:"https://sun9-2.vkuserphoto.ru/s/v1/ig2/bQ_Uru0-6oI7pnCXqfXL1AN5WmlFEkNyvqdA7ZF4bYjG_r457w5uBhg1lj1mVxYwZJdgui4CBrQOgd1OD3ZlTlVz.jpg?quality=95&as=32x37,48x55,72x82,108x123,160x183,240x274,360x411,480x548,540x617,640x731,720x822,825x942&from=bu&u=bvYotq8nUJj3H4XyA4Rp94j2avV8ZCEBMuEMm_ZWQV8&cs=825x0"},
    {description:"Кто с радостью сможет заменить всё, что изображено на картинке?",photo:"https://fbs.shop.by/pics/items/20250911160959914_bytovaya_texnika_logo.jpg",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:5,successPhoto:"https://sun9-53.vkuserphoto.ru/s/v1/ig2/XrM2LBfVi0T8PCj0LYtZ5pB2G-xeERKAbUI-XymtUKtKAjaTZ80vHaSNoXfQiN6dDTfArqgmK5ifquWmgpRMvkIo.jpg?quality=95&as=32x45,48x68,72x102,108x153,160x227,240x341,304x432&from=bu&u=8tzGGFca3EyPoAcrickYqHjEjcexcA9Xi7u7SZxQvw0&cs=304x0"},
    {description:"У кого дома два пушистых начальника, а на работе — целый отдел, и все его слушаются без вопросов?",options:["Мама","Папа","Аня","Саша","Юля","Бабушка","Алиса"],correct:1,successPhoto:"https://sun9-70.vkuserphoto.ru/s/v1/ig2/s_pKyLT4I2ytKUb8GcUal5bphNsXDHm1fp3Fw5qBiLcvy3fd2bK2OY63wu1s0QW5N_dkqRdjoAVUwRh3mX80gnGy.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,960x1280&from=bu&cs=960x0"}
  ],successMessage:"Пользователи идентифицированы. Доступ разрешён."},
  {type:"multi-quantor",title:"Логический сбой",description:"Алгоритм распределения новогодних данных дал критический сбой. Восстанови истину, решив логические задачи.",questions:[
    {format:"text",description:"<b>Задача 1. «Новогодние подарки»</b><br><br><i>Условие:</i> Мама, Папа, Аня и Саша прячут друг для друга подарки. Каждый спрятал свой подарок в одно из четырёх мест (Шкаф, Диван, Полка, Под ёлкой), завёрнутый в одну из четырёх бумажек (Красная, Синяя, Зелёная, Золотая). Внутри лежат: Книга, Настолка, Косметика, Гаджет.<br><br><i>Известно:</i><br>1. Мама спрятала свой подарок не в Шкафу и не на Полке.<br>2. Подарок в Синей упаковке лежит на Диване.<br>3. Аня получила не Гаджет и не Настолку.<br>4. Саша спрятал свой подарок под Ёлкой, но это не Золотая упаковка.<br>5. Подарок в Красной упаковке — это Настолка.<br>6. Папа получил Косметику, но спрятал её не на Полке.<br>7. Подарок на Полке завёрнут в Зелёную бумагу.<br>8. Мама получила не Книгу.<br><br><b>Вопрос:</b> Что получила Аня и в какую упаковку был завёрнут её подарок?",options:["Книгу в Зелёной упаковке","Гаджет в Синей упаковке","Настолку в Красной упаковке","Косметику в Золотой упаковке"],correct:0,successMessage:"Первая логическая задача решена!"},
    {format:"text",description:"<b>Задача 2. «Прогулка 1 января»</b><br><br><i>Условие:</i> Бабушка, Алиса, Юля и Саша вышли на прогулку. Погода была разной: Снег, Ветер, Солнце, Мороз. Каждый надел что-то одно из гардероба: Шапка, Шарф, Перчатки, Валенки. И каждый занимался своим делом: Лепить снеговика, Кататься на санках, Пить какао, Фотографировать ёлку.<br><br><i>Известно:</i><br>1. Во время Снега они лепили снеговика.<br>2. Юля надела Перчатки, но гуляла не в Ветреную погоду.<br>3. Человек в Валенках катался на санках.<br>4. Бабушка пила какао, но не в Мороз.<br>5. Алиса надела Шарф.<br>6. Во время Мороза человек надел Шапку.<br>7. Саша не катался на санках и не был в Перчатках.<br>8. Алиса не фотографировала ёлку.<br><br><b>Вопрос:</b> Кто катался на санках и в какую погоду это было?",options:["Саша в Ветреную погоду","Бабушка в Мороз","Юля в Солнечную погоду","Алиса во время Снега"],correct:2,successMessage:"Вторая задача решена!"},
    {format:"formal",description:"<b>Задача 3. «Подготовка подарков своими руками»</b><br><br><i>Обозначения:</i><br>• ∀ — «для каждого»<br>• ∃! — «существует ровно один»<br>• ∧ — «и»<br>• ⟺ — «тогда и только тогда»<br>• ≠ — «не равно»<br>• r(x) — материал, с которым работала x<br>• i(x) — инструмент x<br>• v(x) — время работы x<br><br><i>Аксиомы:</i><br>Пусть H = {Мама, Аня, Юля, Алиса}, R = {Бумага, Ткань, Бисер, Дерево}, I = {Ножницы, Иголка, Кисточка, Резец}, V = {Утро, День, Вечер, Ночь}.<br><br>1. ∀x ∈ H, ∃!r ∈ R, ∃!i ∈ I, ∃!v ∈ V<br>2. r(Мама) = Бисер ∧ v(Мама) ≠ Ночь<br>3. ∀x ∈ H: i(x) = Иголка ⟺ r(x) = Ткань<br>4. i(Аня) = Резец ∧ v(Аня) ≠ Утро<br>5. v(Юля) = День ∧ r(Юля) ≠ Бумага<br>6. ∀x ∈ H: v(x) = Вечер ⟺ i(x) = Ножницы<br>7. r(Алиса) ≠ Дерево ∧ i(Алиса) ≠ Иголка<br>8. ∀x ∈ H: r(x) = Бумага ⟺ i(x) = Ножницы<br>9. v(Мама) ≠ День<br><br><b>Вопрос:</b> Чему равно r(Юля) и v(Юля)?",options:["r(Юля) = Ткань, v(Юля) = День","r(Юля) = Бисер, v(Юля) = Утро","r(Юля) = Бумага, v(Юля) = Вечер","r(Юля) = Дерево, v(Юля) = Ночь"],correct:0,successMessage:"Формальная задача решена!"},
    {format:"formal",description:"<b>Задача 4. «Новогодний завтрак»</b><br><br><i>Обозначения:</i><br>• ∀ — «для каждого»<br>• ∃! — «существует ровно один»<br>• ∧ — «и»<br>• ⟺ — «тогда и только тогда»<br>• ≠ — «не равно»<br>• d(x) — напиток x<br>• e(x) — выпечка x<br>• s(x) — цвет тарелки x<br><br><i>Аксиомы:</i><br>Пусть B = {Мама, Папа, Аня, Саша}, D = {Чай, Кофе, Какао, Сок}, E = {Блин, Пирожок, Булочка, Круассан}, S = {Белая, Синяя, Красная, Зелёная}.<br><br>1. ∀x ∈ B, ∃!d ∈ D, ∃!e ∈ E, ∃!s ∈ S<br>2. d(Мама) = Чай ∧ e(Мама) ≠ Блин<br>3. ∀x ∈ B: s(x) = Синяя ⟺ e(x) = Круассан<br>4. d(Папа) = Кофе ∧ s(Папа) ≠ Красная<br>5. e(Аня) = Булочка ∧ d(Аня) ≠ Сок<br>6. ∀x ∈ B: s(x) = Зелёная ⟺ d(x) = Какао<br>7. e(Саша) ≠ Пирожок ∧ d(Саша) ≠ Чай<br>8. ∀x ∈ B: e(x) = Блин ⟺ s(x) = Красная<br>9. s(Мама) ≠ Синяя<br><br><b>Вопрос:</b> Чему равно e(Саша), d(Саша) и s(Саша)?",options:["e = Блин, d = Сок, s = Красная","e = Круассан, d = Кофе, s = Синяя","e = Булочка, d = Какао, s = Зелёная","e = Пирожок, d = Чай, s = Белая"],correct:0,successMessage:"Все логические задачи решены!"}
  ],successMessage:"Логический модуль полностью восстановлен."},
  {type:"photo",title:"База данных воспоминаний",description:"Система закрыла одно семейное фото. Обсудите вслух — что это за фото и в каком году оно сделано — и выберите ответ.",photoUrl:"https://static.vecteezy.com/system/resources/thumbnails/044/755/631/small_2x/censor-checkered-texture-pixel-mosaic-pattern-blur-effect-hiding-text-image-or-another-forbidden-prohibited-or-privacy-content-adult-only-or-parenting-control-concep-vector.jpg",photoUrlFull:"https://avatars.mds.yandex.net/i?id=c2c513164f8ef254e7c3e146aed02fa0_l-5351536-images-thumbs&n=13",options:["Отпуск на море, 2023","Новый год всей семьёй, 2026","День рождения, 2024","Прогулка в парке, 2025"],correct:1,successMessage:"Воспоминания восстановлены."},
  {type:"video",title:"Восстановление видео-архива",description:"Видео прервалось на самом интересном месте! Посмотрите фрагмент и угадайте, что было дальше.",videoUrl:"https://www.w3schools.com/html/mov_bbb.mp4",stopAt:3,options:["Папа сказал тост","Мама принесла торт","Брат включил музыку","Сестра сделала фото"],correct:0,successMessage:"Видео-архив восстановлен."},
  {type:"binary",title:"Поиск резервного сервера",description:"⚠️ КРИТИЧЕСКАЯ ОШИБКА: Пропал важный фрагмент кода сайта! Найдите 8 частей двоичного кода, спрятанных в квартире. Каждая часть — 8 бит. Соберите их в правильном порядке (1→2→3→...→8). На каждой бумажке указан номер части.",fullCode:"11010000 10111010 11010000 10111110 11010000 10110111 11010000 10110000",parts:[
    {code:"11010000",hint:"Часть 1",qrImage:"https://sun9-62.vkuserphoto.ru/s/v1/ig2/o69JemBBKvegKDhG1HlFWGBJvILF8xGN6TdMIu9JrjXEYsAVNwc95S_VQa_i-UX4i9nO-nvrrsQoy3L4PiLgFpf8.jpg?quality=95&as=32x32,48x48,72x72,108x107,160x159,240x239,360x358,480x477,540x537,640x636,720x716,1080x1074,1086x1080&from=bu&u=ZSV6Kp_C46TJRNthIag_0WXR-DsWwEmOYFYXW6Fxcrc&cs=1086x0"},
    {code:"10111010",hint:"Часть 2",qrImage:"https://sun9-15.vkuserphoto.ru/s/v1/ig2/nHKRRm4HBNi_Y_Gx7poNtEtz28eaRM90VELUOnR4MRkJZdUMPq4W-XmGpjG9z20wvJ1_UHQQsPCRlKgrcCilS7lPbg6Ohw.jpg?quality=95&as=32x32,48x48,72x72,108x109,160x161,240x242,360x362,480x483,540x544,640x644,720x725,1073x1080&from=bu&u=SfpaR-CVLy7vdBQN1zLv-FifPsWEACzMOMUx_WuW4Hw&cs=1073x0"},
    {code:"11010000",hint:"Часть 3",qrImage:"https://sun9-81.vkuserphoto.ru/s/v1/ig2/q1cqIVuTQ9wX37DOLQa090zvH5hDZhTa083kej5xlxuhWUoBduuLMNtAauv-nn_36JzdixUDVy9QKW9-sBvg8-tJTGv45A.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x161,240x241,360x361,480x482,540x542,640x642,720x723,1076x1080&from=bu&u=Bmqmc0AbH-4iZAUPQkI5TzoaYrIQ1DA0B7lnv-O4zfA&cs=1076x0"},
    {code:"10111110",hint:"Часть 4",qrPuzzle:"⚠️ Часть кода спрятана в квартире! Решите задачу, чтобы узнать где.\n\nКаждая буква русского алфавита имеет номер:\nА=1, Б=2, В=3, Г=4, Д=5, Е=6, Ё=7, Ж=8, З=9, И=10, Й=11, К=12, Л=13, М=14, Н=15, О=16, П=17, Р=18, С=19, Т=20, У=21, Ф=22, Х=23, Ц=24, Ч=25, Ш=26, Щ=27, Ъ=28, Ы=29, Ь=30, Э=31, Ю=32, Я=33\n\nРешите систему:\nx₁ + x₂ = 20\nx₂ - x₃ = 1\nx₃ + x₄ = 13\nx₁ = 2·x₄ + 5\n\nПереведите числа в буквы (x₁x₂x₃x₄) — получите слово. Это место, где спрятана бумажка с кодом."},
    {code:"11010000",hint:"Часть 5",qrImage:"https://sun9-67.vkuserphoto.ru/s/v1/ig2/ARPo8TKGyFItpA3Yp5DaZVGDKx61-r7of-EIQkxg7f-SLPAzVmZOnHbn31XxNHqk3hnLToT59Li0dXBu0Ze6URsI.jpg?quality=95&as=32x31,48x47,72x70,108x105,160x156,240x234,360x351,480x468,540x527,640x624,720x702,1080x1054,1107x1080&from=bu&u=pCrFKkpuYANpNKRvIpfW1Rn3MZNqLeiOc6Ji19XYVbI&cs=1107x0"},
    {code:"10110111",hint:"Часть 6",qrImage:"https://sun9-47.vkuserphoto.ru/s/v1/ig2/N-olczvjfSPddVo08xxY1KfWe6DxZMzV4QMPG8eieJdjqKHB_U3VV1RFwIQrlQF4M-kPnc2b9YTnyyW87r5aYecIEfKwfg.jpg?quality=95&as=32x32,48x48,72x72,108x107,160x159,240x239,360x358,480x478,540x538,640x637,720x717,1080x1075,1085x1080&from=bu&u=z7Xkh-U_4uKI2vNHvrgBpveZiEIsETwQ9ttGwjxp8p4&cs=1085x0"},
    {code:"11010000",hint:"Часть 7",qrImage:"https://sun9-7.vkuserphoto.ru/s/v1/ig2/TxzrAvfX2CYheGbJmmPbq6Qo3RKi6_2X8Qc82L1E1Mj_9rqfdsCIiFGJOXPu1_Y06icV87AfjUcFYpzH3dczmYGoHURUzg.jpg?quality=95&as=32x33,48x49,72x73,108x110,160x163,240x245,360x367,480x490,540x551,640x653,720x735,1058x1080&from=bu&u=VpZOqFeXrNnTEz-IP6M2cT1ki5MUly_S4IxmUHUKlok&cs=1058x0"},
    {code:"10110000",hint:"Часть 8",qrImage:"https://sun9-70.vkuserphoto.ru/s/v1/ig2/KXH66XGffLNis71pUrSKHW9mQdb4gjJrLadBPZlqx_L6RwKdc4J-yq1dKjGLAl1JOb0o7NWxfzLVvRKPHAyMAHgB.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x239,360x359,480x479,540x538,640x638,720x718,1080x1077,1083x1080&from=bu&u=lx5Y8Gqx3sUA37TmnehcIcKk4WmOuOjbFyVOC0vNK_E&cs=1083x0"}
  ],successMessage:"Резервный сервер подключён. Прогресс: 50%."},
  {type:"quiz",title:"Кулинарный протокол",description:"Какое блюдо мама начинает готовить ПЕРВЫМ за 3 дня до Нового года?",options:["Оливье","Селёдку под шубой","Холодец","Мандарины"],correct:0,successMessage:"Кулинарный протокол восстановлен."},
  {type:"action",title:"Командная синхронизация",description:"⚡ Встаньте в круг и сделайте одновременно: хлопок над головой + поворот на 90° + крикните «О-О-О!»",successMessage:"Синхронизация завершена. Все пользователи в сети."},
  {type:"physical",title:"Поиск главного ключа",description:"🔑 Финальный ключ спрятан в квартире. Подсказка: там, где хранятся самые тёплые воспоминания (фотоальбом / под ёлку / коробка с игрушками).",successMessage:"Главный ключ найден!"}
];

let quests = [];
let currentQuestIndex = 0;
let currentQuestionIndex = 0;
let solvedCount = 0;
const ERROR_IDS = ['error1','error2','error3','error4','error5','error6','error7','error8'];
let currentVideo = null;
let selectedBinaryCard = null;
let binarySlots = [null,null,null,null,null,null,null,null];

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
    const photoHtml = qq.photo ? `<div class="question-photo-container"><img class="question-photo" src="${qq.photo}" alt="Фото"></div>` : '';
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title} (${currentQuestionIndex+1}/${q.questions.length})</div>
       <div class="module-description">${q.description}</div>
       <div class="question-description">${nl(qq.description)}</div>
       ${photoHtml}
       <div class="options">${opts}</div>`;
  }
  else if(q.type==='multi-quantor'){
    const qq=q.questions[currentQuestionIndex];
    const opts=qq.options.map((o,i)=>`<button class="option-btn" onclick="checkMultiAnswer(${i})">${o}</button>`).join('');
    const descClass = qq.format === 'formal' ? 'quantor-text' : 'module-description';
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title} (${currentQuestionIndex+1}/${q.questions.length})</div>
       <div class="${descClass}">${qq.description}</div>
       <div class="options">${opts}</div>`;
  }
  else if(q.type==='quiz'){
    const opts=q.options.map((o,i)=>`<button class="option-btn" onclick="checkAnswer(${i})">${o}</button>`).join('');
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div><div class="module-description">${nl(q.description)}</div><div class="options">${opts}</div>`;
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
  else if(q.type==='binary'){
    const qrHtml=q.parts.map((p,i)=>{
      const content=p.qrImage 
        ? `<img src="${p.qrImage}" alt="${p.hint}" class="qr-image">`
        : `<div class="qr-puzzle">${nl(p.qrPuzzle)}</div>`;
      return `<div class="qr-container">
        <div class="qr-hint">${p.hint}</div>
        ${content}
      </div>`;
    }).join('');
    c=`<div class="module-title">Модуль ${currentQuestIndex+1}: ${q.title}</div>
       <div class="module-description">${nl(q.description)}</div>
       <div class="qr-grid">${qrHtml}</div>
       <div class="binary-mode-select">
         <button class="action-btn" onclick="showBinaryManual()">✍️ Ввести код вручную</button>
         <button class="action-btn" onclick="showBinaryAssembly()">🧩 Собрать из частей</button>
       </div>`;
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

function showBinaryManual(){
  const q=quests[currentQuestIndex];
  const qrHtml=q.parts.map((p,i)=>{
    const content=p.qrImage 
      ? `<img src="${p.qrImage}" alt="${p.hint}" class="qr-image">`
      : `<div class="qr-puzzle">${nl(p.qrPuzzle)}</div>`;
    return `<div class="qr-container">
      <div class="qr-hint">${p.hint}</div>
      ${content}
    </div>`;
  }).join('');
  
  document.getElementById('screen').innerHTML=`
    <div class="module-title">Ручной ввод кода</div>
    <div class="module-description">Найдите все 8 частей кода в квартире. Сканируйте QR-коды или решите задачу, чтобы узнать, где спрятаны бумажки. Введите полный код в правильном порядке (1→2→3→...→8).</div>
    <div class="qr-grid">${qrHtml}</div>
    <input type="text" class="binary-input" id="binaryInput" placeholder="11010000 10111010 ...">
    <button class="action-btn" onclick="checkBinaryCode()">✓ Проверить</button>
    <button class="action-btn" style="background:#666;margin-left:10px;" onclick="showCurrentQuest()">← Назад</button>`;
}

function showBinaryAssembly(){
  const q=quests[currentQuestIndex];
  binarySlots=[null,null,null,null,null,null,null,null];
  selectedBinaryCard=null;
  
  const qrHtml=q.parts.map((p,i)=>{
    const content=p.qrImage 
      ? `<img src="${p.qrImage}" alt="${p.hint}" class="qr-image">`
      : `<div class="qr-puzzle">${nl(p.qrPuzzle)}</div>`;
    return `<div class="qr-container">
      <div class="qr-hint">${p.hint}</div>
      ${content}
    </div>`;
  }).join('');
  
  const parts=[...q.parts].sort(()=>Math.random()-0.5);
  const partsHtml=parts.map((p,i)=>`<div class="binary-card" data-code="${p.code}" onclick="selectBinaryPart(this)">${p.code}</div>`).join('');
  
  document.getElementById('screen').innerHTML=`
    <div class="module-title">Сборка из частей</div>
    <div class="module-description">Найдите все 8 частей кода в квартире. Сканируйте QR-коды или решите задачу, чтобы узнать, где спрятаны бумажки. Затем расставьте части в правильном порядке (1→2→3→...→8).<br><br><b>Как пользоваться:</b> 1) Нажмите на карточку с кодом (она подсветится золотым). 2) Нажмите на пустой слот — карточка встанет туда. 3) Чтобы убрать карточку из слота — нажмите на этот слот ещё раз.</div>
    <div class="qr-grid">${qrHtml}</div>
    <div class="binary-slots" id="binarySlots">
      ${[0,1,2,3,4,5,6,7].map(i=>`<div class="binary-slot" data-index="${i}" onclick="placeOrRemoveBinaryPart(this)">${i+1}. ___</div>`).join('')}
    </div>
    <div class="binary-cards" id="binaryCards">${partsHtml}</div>
    <button class="action-btn" onclick="checkBinaryAssembly()">✓ Проверить</button>
    <button class="action-btn" style="background:#666;margin-left:10px;" onclick="resetBinarySlots()">🔄 Сбросить</button>
    <button class="action-btn" style="background:#666;margin-left:10px;" onclick="showCurrentQuest()">← Назад</button>`;
}

function selectBinaryPart(card){
  if(card.classList.contains('used')) return;
  document.querySelectorAll('.binary-card').forEach(c=>c.classList.remove('selected'));
  card.classList.add('selected');
  selectedBinaryCard=card;
}

function placeOrRemoveBinaryPart(slot){
  const index=parseInt(slot.dataset.index);
  
  // Если в слоте уже есть карточка — убираем её
  if(binarySlots[index]){
    const code=binarySlots[index];
    binarySlots[index]=null;
    slot.textContent=`${index+1}. ___`;
    slot.dataset.code='';
    slot.style.borderColor='#333';
    slot.style.color='#888';
    
    const card=document.querySelector(`.binary-card[data-code="${code}"]`);
    if(card){
      card.classList.remove('used');
      card.style.opacity='1';
      card.style.pointerEvents='auto';
    }
    return;
  }
  
  // Если выбрана карточка — ставим её в слот
  if(!selectedBinaryCard) {
    alert('Сначала выберите карточку с кодом (кликните на неё), затем нажмите на нужный слот');
    return;
  }
  
  const code=selectedBinaryCard.dataset.code;
  slot.textContent=`${index+1}. ${code}`;
  slot.dataset.code=code;
  binarySlots[index]=code;
  
  selectedBinaryCard.classList.add('used');
  selectedBinaryCard.classList.remove('selected');
  selectedBinaryCard.style.opacity='0.3';
  selectedBinaryCard.style.pointerEvents='none';
  selectedBinaryCard=null;
  
  slot.style.borderColor='#4ade80';
  slot.style.color='#4ade80';
}

function resetBinarySlots(){
  binarySlots=[null,null,null,null,null,null,null,null];
  document.querySelectorAll('.binary-slot').forEach((slot,i)=>{
    slot.textContent=`${i+1}. ___`;
    slot.dataset.code='';
    slot.style.borderColor='#333';
    slot.style.color='#888';
  });
  document.querySelectorAll('.binary-card').forEach(card=>{
    card.classList.remove('used','selected');
    card.style.opacity='1';
    card.style.pointerEvents='auto';
  });
  selectedBinaryCard=null;
}

function checkBinaryCode(){
  const q=quests[currentQuestIndex];
  const input=document.getElementById('binaryInput').value.trim();
  if(input===q.fullCode){
    showBinarySuccess();
  } else {
    alert('Код неверный! Проверьте все 8 частей. Правильный формат: 8 групп по 8 бит через пробел.');
  }
}

function checkBinaryAssembly(){
  const q=quests[currentQuestIndex];
  const userCode=binarySlots.join(' ');
  if(userCode===q.fullCode){
    showBinarySuccess();
  } else {
    alert('Код неверный! Проверьте порядок частей. Правильный формат: 8 групп по 8 бит через пробел.');
  }
}

function showBinarySuccess(){
  solvedCount++;
  const pct=Math.round((solvedCount/quests.length)*100);
  document.getElementById('progressFill').style.width=pct+'%';
  document.getElementById('progressText').textContent=pct+'%';
  updateVisualStage();
  triggerFlash();
  document.getElementById('screen').innerHTML=`
    <div class="success-screen">
      <div class="success-icon">🐐</div>
      <div class="success-title">КОЗА — СИМВОЛ ГОДА!</div>
      <div class="success-message">Код принят! Резервный сервер подключён.</div>
      <button class="action-btn" onclick="nextQuest()">▶ Следующий модуль</button>
    </div>`;
}

function showModuleSuccess(q){
  solvedCount++;
  const pct=Math.round((solvedCount/quests.length)*100);
  document.getElementById('progressFill').style.width=pct+'%';
  document.getElementById('progressText').textContent=pct+'%';
  updateVisualStage();
  triggerFlash();
  document.getElementById('screen').innerHTML=`
    <div class="success-screen">
      <div class="success-icon">✅</div>
      <div class="success-title">МОДУЛЬ ВОССТАНОВЛЕН!</div>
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
