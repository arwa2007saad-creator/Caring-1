/* ============================================================
   روتيني — Habit Engine
   ============================================================ */

const LS_HABITS = 'rt_habits_v1';
const LS_COMPLETIONS = 'rt_completions_v1';

const ARABIC_WEEKDAYS = ['الحد','الاتنين','الثلاثاء','الأربع','الخميس','الجمعة','السبت'];
const ARABIC_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const ARABIC_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];

function ar(n){ return String(n).split('').map(d => /[0-9]/.test(d) ? ARABIC_DIGITS[+d] : d).join(''); }
function pad(n){ return n < 10 ? '0'+n : ''+n; }
function toKey(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function fromKey(k){ const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d); }
function addDays(dateOrKey, n){
  const d = typeof dateOrKey === 'string' ? fromKey(dateOrKey) : new Date(dateOrKey);
  d.setDate(d.getDate()+n);
  return d;
}
function daysInMonth(year, monthIndex0){ return new Date(year, monthIndex0+1, 0).getDate(); }
function uid(){ return 'h_' + Math.random().toString(36).slice(2,10) + Date.now().toString(36).slice(-4); }

/* ============================================================
   DEFAULT SEED DATA
   ============================================================ */
function defaultHabits(){
  const today = toKey(new Date());
  const D = (name, icon, category, timeBand) => ({
    id: uid(), name, icon, category, frequency:'daily', timeBand,
    isChoice:false, choices:[], createdAt: today
  });
  const choiceDaily = (name, icon, category, timeBand, choices) => ({
    id: uid(), name, icon, category, frequency:'daily', timeBand,
    isChoice:true, choices, createdAt: today
  });
  const WC = (name, icon, category, weeklyCount) => ({
    id: uid(), name, icon, category, frequency:'weekly_count', weeklyCount,
    isChoice:false, choices:[], createdAt: today
  });
  const MD = (name, icon, category, monthlyDate) => ({
    id: uid(), name, icon, category, frequency:'monthly_date', monthlyDate,
    isChoice:false, choices:[], createdAt: today
  });
  const IV = (name, icon, category, intervalDays) => ({
    id: uid(), name, icon, category, frequency:'interval', intervalDays,
    isChoice:false, choices:[], createdAt: today
  });

  return [
    // ---- morning ----
    D('كوب مية على الريق','💧','نوم','morning'),
    D('الاستيقاظ الساعة ٢:٣٠','⏰','نوم','morning'),
    D('غسول + مرطب + واقي شمس','☀️','شكل وجمال','morning'),
    D('تنظيف الأسنان','🪥','نظافة','morning'),
    D('بلسم الشفايف','💋','شكل وجمال','morning'),
    D('تمدد ٥ دقايق (فتح الصدر ولف الرقبة)','🧘‍♀️','رياضة','morning'),
    D('فطار بروتين','🍳','تغذية','morning'),

    // ---- evening ----
    D('تنظيف البشرة المسائي','🧴','شكل وجمال','evening'),
    D('تنظيف الأسنان + خيط','🦷','نظافة','evening'),
    D('دش + ترطيب الجسم والكعبين','🚿','نظافة','evening'),
    D('تنظيف السرة','🫧','نظافة','evening'),
    D('مزيل عرق','🌸','نظافة','evening'),
    D('ترطيب وتمشيط أطراف الشعر','💆‍♀️','شكل وجمال','evening'),
    D('مرهم تفتيح المفاصل','✨','شكل وجمال','evening'),
    D('تمدد الرقبة والكتف','🤸‍♀️','رياضة','evening'),
    D('وضعية نوم صح (مخدة بين الدراعين)','🛏️','نوم','evening'),
    D('النوم من ٨:٣٠ لـ ١٠:٠٠','🌙','نوم','evening'),
    D('سطرين كتابة / امتنان','✍️','نفسي','evening'),

    // ---- all day ----
    D('شرب ٢-٣ لتر مية','💦','تغذية','allday'),
    D('الالتزام بمواعيد الأكل التلاتة','🍽️','تغذية','allday'),
    D('فاكهة وخضار وسمسم/أعشاب','🍎','تغذية','allday'),
    D('تجنب الأكل المضر','🚫','تغذية','allday'),
    D('بلسم بدل قضم الشفايف','👄','نفسي','allday'),
    D('الانتباه لوضعية الجلوس','🪑','رياضة','allday'),
    D('عدم لمس أو فرقعة الحبوب','🙅‍♀️','شكل وجمال','allday'),
    choiceDaily('رياضة (اختاري واحد)','🏃‍♀️','رياضة','allday', ['بلانك','سكوات','مشي','قفز مع رفع الدراعين']),

    // ---- weekly (agenda) ----
    WC('غسيل الشعر','🚿','شكل وجمال', 3),
    WC('ماسك زيت للشعر','🫒','شكل وجمال', 1),
    WC('تقشير الوش','🌿','شكل وجمال', 1),
    WC('تقشير الجسم','🧖‍♀️','نظافة', 1),
    WC('العناية بالأظافر','💅','شكل وجمال', 1),
    WC('وقت راحة نفسية ليكي بس','🌷','نفسي', 1),

    // ---- monthly (agenda) ----
    MD('قص أطراف الشعر','✂️','شكل وجمال', 1),
    MD('صور وقياسات للمتابعة','📸','نفسي', 1),

    // ---- interval / periodic (agenda) ----
    IV('حلاقة شعر الجسم','🪒','نظافة', 14),
    IV('قص الأظافر','💎','نظافة', 10),
  ];
}

/* ============================================================
   STATE
   ============================================================ */
let habits = [];
let completions = {};
let selectedDate = toKey(new Date());
let currentView = 'today';
let editingHabitId = null;
let modalState = { frequency:'daily', timeBand:'morning', days:new Set(), isChoice:false, choices:[] };

function loadState(){
  try{
    const h = JSON.parse(localStorage.getItem(LS_HABITS));
    habits = Array.isArray(h) && h.length ? h : defaultHabits();
  }catch(e){ habits = defaultHabits(); }
  try{
    const c = JSON.parse(localStorage.getItem(LS_COMPLETIONS));
    completions = c && typeof c === 'object' ? c : {};
  }catch(e){ completions = {}; }
  saveState();
}
function saveState(){
  localStorage.setItem(LS_HABITS, JSON.stringify(habits));
  localStorage.setItem(LS_COMPLETIONS, JSON.stringify(completions));
}

/* ============================================================
   DUE-LOGIC
   ============================================================ */
function weekStart(dateKey){
  // week starts Saturday (common reference in Arabic calendars)
  const d = fromKey(dateKey);
  const day = d.getDay(); // 0=Sun..6=Sat
  const diff = (day + 1) % 7; // days since Saturday
  return addDays(d, -diff);
}
function completionsCountInWeek(habitId, dateKey){
  const start = weekStart(dateKey);
  let count = 0;
  for(let i=0;i<7;i++){
    const k = toKey(addDays(start, i));
    if (k > dateKey) break;
    if (completions[k] && completions[k][habitId] !== undefined) count++;
  }
  return count;
}
function lastCompletionBeforeOrOn(habitId, dateKey){
  let last = null;
  for(const k of Object.keys(completions)){
    if (k <= dateKey && completions[k][habitId] !== undefined){
      if (!last || k > last) last = k;
    }
  }
  return last;
}
function isDueOnDate(habit, dateKey){
  switch(habit.frequency){
    case 'daily': return true;
    case 'weekdays':{
      const wd = fromKey(dateKey).getDay();
      return (habit.days||[]).includes(wd);
    }
    case 'weekly_count':{
      const doneThisWeek = completionsCountInWeek(habit.id, dateKey);
      const doneToday = !!(completions[dateKey] && completions[dateKey][habit.id] !== undefined);
      return doneToday || doneThisWeek < habit.weeklyCount;
    }
    case 'monthly_date':{
      const d = fromKey(dateKey);
      const dim = daysInMonth(d.getFullYear(), d.getMonth());
      const target = Math.min(habit.monthlyDate, dim);
      return d.getDate() === target;
    }
    case 'interval':{
      const lastReal = lastCompletionBeforeOrOn(habit.id, toKey(addDays(dateKey,-1)));
      const anchor = lastReal || habit.createdAt;
      const nextDue = toKey(addDays(anchor, lastReal ? habit.intervalDays : 0));
      return dateKey >= nextDue;
    }
    default: return false;
  }
}
function isDoneOnDate(habit, dateKey){
  return !!(completions[dateKey] && completions[dateKey][habit.id] !== undefined);
}
function freqLabel(habit){
  switch(habit.frequency){
    case 'daily': return 'يومي';
    case 'weekdays': return (habit.days||[]).map(d=>ARABIC_WEEKDAYS[d]).join('، ');
    case 'weekly_count': return `${ar(habit.weeklyCount)} مرة/أسبوع`;
    case 'monthly_date': return `شهري - يوم ${ar(habit.monthlyDate)}`;
    case 'interval': return `كل ${ar(habit.intervalDays)} يوم`;
    default: return '';
  }
}

/* ============================================================
   TOGGLE
   ============================================================ */
function toggleHabit(habitId, dateKey, choiceIndex){
  if(!completions[dateKey]) completions[dateKey] = {};
  const cur = completions[dateKey][habitId];
  if (choiceIndex !== undefined){
    if (cur === choiceIndex) delete completions[dateKey][habitId];
    else completions[dateKey][habitId] = choiceIndex;
  } else {
    if (cur !== undefined) delete completions[dateKey][habitId];
    else completions[dateKey][habitId] = true;
  }
  saveState();
  renderAll();
}

/* ============================================================
   RENDER: HERO / ARC
   ============================================================ */
function renderHero(){
  const hour = new Date().getHours();
  const greetEl = document.getElementById('greeting-text');
  let g = 'صباح الفل ✨';
  if (hour >= 12 && hour < 17) g = 'يومك سعيد 🌤️';
  else if (hour >= 17 && hour < 21) g = 'مسا الفل 🌇';
  else if (hour >= 21 || hour < 5) g = 'تصبحي على خير 🌙';
  greetEl.textContent = g;

  const dEl = document.getElementById('hijri-date');
  const d = fromKey(selectedDate);
  dEl.textContent = `${ARABIC_WEEKDAYS[d.getDay()]}، ${ar(d.getDate())} ${ARABIC_MONTHS[d.getMonth()]}`;

  const dailyHabits = habits.filter(h=>h.frequency==='daily');
  const bandStats = {morning:[0,0], evening:[0,0], allday:[0,0]};
  dailyHabits.forEach(h=>{
    bandStats[h.timeBand][1]++;
    if(isDoneOnDate(h, selectedDate)) bandStats[h.timeBand][0]++;
  });

  const total = dailyHabits.length;
  const done = bandStats.morning[0]+bandStats.evening[0]+bandStats.allday[0];
  const pct = total ? Math.round(done/total*100) : 0;
  document.getElementById('sun-arc-pct').textContent = ar(pct)+'٪';

  ['morning','allday','evening'].forEach(band=>{
    const path = document.getElementById('arc-'+band);
    const len = path.getTotalLength();
    const [d0,t0] = bandStats[band];
    const ratio = t0 ? d0/t0 : 0;
    path.style.strokeDasharray = `${len*ratio} ${len}`;
  });
}

/* ============================================================
   RENDER: CALENDAR STRIP
   ============================================================ */
function renderCalStrip(){
  const strip = document.getElementById('cal-strip');
  strip.innerHTML = '';
  const todayKey = toKey(new Date());
  const start = addDays(new Date(), -4);
  for(let i=0;i<16;i++){
    const d = addDays(start, i);
    const k = toKey(d);
    const btn = document.createElement('button');
    btn.className = 'cal-day' + (k===todayKey?' today':'') + (k===selectedDate?' selected':'');
    const hasAny = completions[k] && Object.keys(completions[k]).length>0;
    if (hasAny) btn.classList.add('has-progress');
    btn.innerHTML = `<span class="cd-name">${ARABIC_WEEKDAYS[d.getDay()].slice(0,4)}</span><span class="cd-num">${ar(d.getDate())}</span><span class="cd-dot"></span>`;
    btn.onclick = ()=>{ selectedDate = k; renderAll(true); };
    strip.appendChild(btn);
  }
  setTimeout(()=>{
    const sel = strip.querySelector('.cal-day.selected') || strip.querySelector('.cal-day.today');
    if (sel) sel.scrollIntoView({inline:'center', block:'nearest'});
  }, 0);
}

/* ============================================================
   RENDER: HABIT CARD (shared)
   ============================================================ */
function habitCard(habit, dateKey, isAgenda){
  const li = document.createElement('li');
  const done = isDoneOnDate(habit, dateKey);
  li.className = 'habit-card' + (done && !habit.isChoice ? ' done':'');

  const icon = document.createElement('div');
  icon.className = 'habit-icon';
  icon.textContent = habit.icon || '🌿';

  const info = document.createElement('div');
  info.className = 'habit-info';
  const nameEl = document.createElement('div');
  nameEl.className = 'habit-name' + (done?' done':'');
  nameEl.textContent = habit.name;
  const metaEl = document.createElement('div');
  metaEl.className = 'habit-meta';
  metaEl.textContent = isAgenda ? freqLabel(habit) : habit.category;
  info.appendChild(nameEl); info.appendChild(metaEl);

  li.appendChild(icon);
  li.appendChild(info);

  if (habit.isChoice){
    const wrap = document.createElement('div');
    // keep circle hint but real interaction on chips
    if (!isAgenda){
      // render chips below in a column layout: put circle showing overall done state
    }
    const circle = document.createElement('div');
    circle.className = 'check-circle' + (done?' done':'');
    circle.innerHTML = done ? '✓' : '';
    li.appendChild(circle);

    const full = document.createElement('div');
    full.style.flexBasis = '100%';
    const chipsRow = document.createElement('div');
    chipsRow.className = 'choice-row';
    const curChoice = completions[dateKey] && completions[dateKey][habit.id];
    habit.choices.forEach((c, idx)=>{
      const chip = document.createElement('button');
      chip.type='button';
      chip.className = 'choice-chip' + (curChoice===idx?' chosen':'');
      chip.textContent = c;
      chip.onclick = ()=> toggleHabit(habit.id, dateKey, idx);
      chipsRow.appendChild(chip);
    });
    li.style.flexWrap = 'wrap';
    li.appendChild(chipsRow);
  } else {
    const circle = document.createElement('div');
    circle.className = 'check-circle' + (done?' done':'');
    circle.innerHTML = done ? '✓' : '';
    circle.onclick = ()=> toggleHabit(habit.id, dateKey);
    li.appendChild(circle);
    li.onclick = (e)=>{ toggleHabit(habit.id, dateKey); };
  }
  return li;
}

/* ============================================================
   RENDER: TODAY VIEW
   ============================================================ */
function renderToday(){
  ['morning','evening','allday'].forEach(band=>{
    const list = document.getElementById('list-'+band);
    list.innerHTML = '';
    const items = habits.filter(h=>h.frequency==='daily' && h.timeBand===band);
    document.getElementById('count-'+band).textContent =
      items.length ? `${ar(items.filter(h=>isDoneOnDate(h,selectedDate)).length)}/${ar(items.length)}` : '';
    items.forEach(h=> list.appendChild(habitCard(h, selectedDate, false)));
  });

  const agendaList = document.getElementById('list-agenda');
  agendaList.innerHTML = '';
  const agendaItems = habits.filter(h=> h.frequency!=='daily' && isDueOnDate(h, selectedDate));
  document.getElementById('count-agenda').textContent = agendaItems.length ? ar(agendaItems.length) : '';
  document.getElementById('agenda-empty').hidden = agendaItems.length !== 0;
  agendaItems.forEach(h=> agendaList.appendChild(habitCard(h, selectedDate, true)));
}

/* ============================================================
   RENDER: MANAGE VIEW
   ============================================================ */
function renderManage(){
  const wrap = document.getElementById('manage-list');
  wrap.innerHTML = '';
  const grouped = {};
  habits.forEach(h=>{ (grouped[h.category] = grouped[h.category]||[]).push(h); });
  Object.keys(grouped).forEach(cat=>{
    const title = document.createElement('div');
    title.className = 'section-title';
    title.textContent = cat;
    wrap.appendChild(title);
    grouped[cat].forEach(h=>{
      const card = document.createElement('div');
      card.className = 'manage-card';
      card.innerHTML = `
        <div class="habit-icon">${h.icon||'🌿'}</div>
        <div class="habit-info">
          <div class="habit-name">${h.name}</div>
          <div class="habit-meta">${h.frequency==='daily' ? ({morning:'صباحاً',evening:'مساءً',allday:'طول اليوم'}[h.timeBand]) : freqLabel(h)}${h.isChoice?' · اختيارات':''}</div>
        </div>
        <span class="chev">‹</span>`;
      card.onclick = ()=> openModal(h);
      wrap.appendChild(card);
    });
  });
}

/* ============================================================
   RENDER: PROGRESS VIEW
   ============================================================ */
function dailyCompletionRate(dateKey){
  const dailyHabits = habits.filter(h=>h.frequency==='daily');
  if (!dailyHabits.length) return 0;
  const done = dailyHabits.filter(h=>isDoneOnDate(h,dateKey)).length;
  return done/dailyHabits.length;
}
function renderProgress(){
  const todayKey = toKey(new Date());
  // streak
  let streak = 0;
  let cursor = todayKey;
  while(true){
    if (dailyCompletionRate(cursor) >= 0.5){ streak++; cursor = toKey(addDays(cursor,-1)); }
    else break;
    if (streak > 365) break;
  }
  document.getElementById('stat-streak').textContent = ar(streak);

  // week %
  let sum=0;
  for(let i=0;i<7;i++) sum += dailyCompletionRate(toKey(addDays(todayKey,-i)));
  document.getElementById('stat-week').textContent = ar(Math.round(sum/7*100))+'٪';

  // total completions
  let total=0;
  Object.values(completions).forEach(day=> total += Object.keys(day).length);
  document.getElementById('stat-total').textContent = ar(total);

  // heatmap: 8 weeks x 7 days
  const hm = document.getElementById('heatmap');
  hm.innerHTML = '';
  const startW = weekStart(todayKey);
  const weekStartDate = addDays(startW, -7*7);
  for(let w=0; w<8; w++){
    const col = document.createElement('div');
    col.className = 'heat-col';
    for(let d=0; d<7; d++){
      const k = toKey(addDays(weekStartDate, w*7+d));
      const rate = k <= todayKey ? dailyCompletionRate(k) : 0;
      const cell = document.createElement('div');
      cell.className = 'heat-cell';
      if (k <= todayKey){
        const alpha = rate===0 ? 0.12 : 0.25 + rate*0.65;
        cell.style.background = `rgba(111,143,107,${alpha})`;
      }
      col.appendChild(cell);
    }
    hm.appendChild(col);
  }

  // category bars (last 30 days)
  const catBars = document.getElementById('category-bars');
  catBars.innerHTML = '';
  const cats = {};
  habits.forEach(h=>{ cats[h.category] = cats[h.category] || {done:0,due:0}; });
  for(let i=0;i<30;i++){
    const k = toKey(addDays(todayKey,-i));
    habits.forEach(h=>{
      let due=false;
      try{ due = isDueOnDate(h,k); }catch(e){ due=false; }
      if(due){
        cats[h.category].due++;
        if(isDoneOnDate(h,k)) cats[h.category].done++;
      }
    });
  }
  Object.keys(cats).forEach(cat=>{
    const {done,due} = cats[cat];
    const pct = due ? Math.round(done/due*100) : 0;
    const row = document.createElement('div');
    row.className = 'cat-row';
    row.innerHTML = `<div class="cat-top"><span>${cat}</span><span>${ar(pct)}٪</span></div>
      <div class="cat-track"><div class="cat-fill" style="width:${pct}%"></div></div>`;
    catBars.appendChild(row);
  });
}

/* ============================================================
   RENDER ALL
   ============================================================ */
function renderAll(){
  renderHero();
  renderCalStrip();
  renderToday();
  if (currentView==='habits') renderManage();
  if (currentView==='progress') renderProgress();
}

/* ============================================================
   VIEW SWITCHING
   ============================================================ */
function switchView(view){
  currentView = view;
  document.querySelector('.hero').classList.toggle('view-hidden', view!=='today');
  document.getElementById('cal-strip').classList.toggle('view-hidden', view!=='today');
  document.getElementById('view-today').classList.toggle('view-hidden', view!=='today');
  document.getElementById('view-habits').classList.toggle('view-hidden', view!=='habits');
  document.getElementById('view-progress').classList.toggle('view-hidden', view!=='progress');
  document.querySelectorAll('.nav-btn').forEach(b=> b.classList.toggle('active', b.dataset.view===view));
  if (view==='habits') renderManage();
  if (view==='progress') renderProgress();
}

/* ============================================================
   MODAL
   ============================================================ */
const freqGroups = {
  daily: ['grp-timeband'],
  weekdays: ['grp-weekdays'],
  weekly_count: ['grp-weeklycount'],
  monthly_date: ['grp-monthlydate'],
  interval: ['grp-interval'],
};
function showFreqGroups(freq){
  ['grp-timeband','grp-weekdays','grp-weeklycount','grp-monthlydate','grp-interval'].forEach(id=>{
    document.getElementById(id).hidden = true;
  });
  (freqGroups[freq]||[]).forEach(id=> document.getElementById(id).hidden = false);
}

function openModal(habit){
  editingHabitId = habit ? habit.id : null;
  document.getElementById('modal-title').textContent = habit ? 'تعديل العادة' : 'عادة جديدة';
  document.getElementById('delete-habit-btn').hidden = !habit;

  document.getElementById('f-name').value = habit ? habit.name : '';
  document.getElementById('f-icon').value = habit ? (habit.icon||'') : '';
  document.getElementById('f-category').value = habit ? habit.category : 'نظافة';
  document.getElementById('f-frequency').value = habit ? habit.frequency : 'daily';
  document.getElementById('f-weeklycount').value = habit && habit.weeklyCount ? habit.weeklyCount : 1;
  document.getElementById('f-monthlydate').value = habit && habit.monthlyDate ? habit.monthlyDate : 1;
  document.getElementById('f-interval').value = habit && habit.intervalDays ? habit.intervalDays : 14;
  document.getElementById('f-ischoice').checked = !!(habit && habit.isChoice);

  modalState.days = new Set(habit && habit.days ? habit.days : []);
  document.querySelectorAll('.wd-opt').forEach(b=> b.classList.toggle('active', modalState.days.has(+b.dataset.val)));

  const tb = habit && habit.timeBand ? habit.timeBand : 'morning';
  document.querySelectorAll('.seg-opt').forEach(b=> b.classList.toggle('active', b.dataset.val===tb));

  modalState.choices = habit && habit.choices ? [...habit.choices] : [];
  renderChoicesEditor();
  document.getElementById('grp-choices').hidden = !document.getElementById('f-ischoice').checked;

  showFreqGroups(document.getElementById('f-frequency').value);
  document.getElementById('modal-overlay').hidden = false;
}
function closeModal(){
  document.getElementById('modal-overlay').hidden = true;
  editingHabitId = null;
}
function renderChoicesEditor(){
  const wrap = document.getElementById('choices-list');
  wrap.innerHTML = '';
  modalState.choices.forEach((c, idx)=>{
    const row = document.createElement('div');
    row.className = 'choice-edit-row';
    row.innerHTML = `<input type="text" value="${c.replace(/"/g,'&quot;')}" data-idx="${idx}">
      <button type="button" class="choice-remove" data-idx="${idx}">✕</button>`;
    wrap.appendChild(row);
  });
  wrap.querySelectorAll('input').forEach(inp=>{
    inp.oninput = ()=>{ modalState.choices[+inp.dataset.idx] = inp.value; };
  });
  wrap.querySelectorAll('.choice-remove').forEach(btn=>{
    btn.onclick = ()=>{ modalState.choices.splice(+btn.dataset.idx,1); renderChoicesEditor(); };
  });
}

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._tm);
  showToast._tm = setTimeout(()=> t.classList.remove('show'), 1800);
}

/* ============================================================
   INIT / EVENTS
   ============================================================ */
function init(){
  loadState();
  renderAll();

  document.querySelectorAll('.nav-btn').forEach(btn=>{
    btn.onclick = ()=> switchView(btn.dataset.view);
  });
  document.getElementById('open-progress-btn').onclick = ()=> switchView('progress');

  document.getElementById('add-habit-btn').onclick = ()=> openModal(null);
  document.getElementById('modal-close').onclick = closeModal;
  document.getElementById('modal-overlay').onclick = (e)=>{ if(e.target.id==='modal-overlay') closeModal(); };

  document.getElementById('f-frequency').onchange = (e)=> showFreqGroups(e.target.value);

  document.querySelectorAll('.seg-opt').forEach(b=>{
    b.onclick = ()=>{ document.querySelectorAll('.seg-opt').forEach(x=>x.classList.remove('active')); b.classList.add('active'); };
  });
  document.querySelectorAll('.wd-opt').forEach(b=>{
    b.onclick = ()=>{
      const v = +b.dataset.val;
      if (modalState.days.has(v)) modalState.days.delete(v); else modalState.days.add(v);
      b.classList.toggle('active');
    };
  });

  document.getElementById('f-ischoice').onchange = (e)=>{
    document.getElementById('grp-choices').hidden = !e.target.checked;
  };
  document.getElementById('add-choice-btn').onclick = ()=>{
    modalState.choices.push('');
    renderChoicesEditor();
  };

  document.getElementById('delete-habit-btn').onclick = ()=>{
    if (!editingHabitId) return;
    if (!confirm('متأكدة إنك عايزة تمسحي العادة دي؟')) return;
    habits = habits.filter(h=>h.id!==editingHabitId);
    Object.values(completions).forEach(day=> delete day[editingHabitId]);
    saveState();
    closeModal();
    renderAll();
    showToast('اتمسحت 🗑️');
  };

  document.getElementById('habit-form').onsubmit = (e)=>{
    e.preventDefault();
    const name = document.getElementById('f-name').value.trim();
    if (!name) return;
    const freq = document.getElementById('f-frequency').value;
    const isChoice = document.getElementById('f-ischoice').checked;
    const choices = modalState.choices.map(c=>c.trim()).filter(Boolean);
    if (isChoice && choices.length < 2){
      alert('ضيفي اختيارين على الأقل');
      return;
    }
    const tb = document.querySelector('.seg-opt.active')?.dataset.val || 'morning';

    const base = {
      id: editingHabitId || uid(),
      name,
      icon: document.getElementById('f-icon').value.trim(),
      category: document.getElementById('f-category').value,
      frequency: freq,
      isChoice,
      choices: isChoice ? choices : [],
      createdAt: editingHabitId ? (habits.find(h=>h.id===editingHabitId)?.createdAt || toKey(new Date())) : toKey(new Date()),
    };
    if (freq==='daily') base.timeBand = tb;
    if (freq==='weekdays') base.days = [...modalState.days];
    if (freq==='weekly_count') base.weeklyCount = +document.getElementById('f-weeklycount').value || 1;
    if (freq==='monthly_date') base.monthlyDate = +document.getElementById('f-monthlydate').value || 1;
    if (freq==='interval') base.intervalDays = +document.getElementById('f-interval').value || 7;

    if (editingHabitId){
      habits = habits.map(h=> h.id===editingHabitId ? base : h);
      showToast('اتعدلت ✅');
    } else {
      habits.push(base);
      showToast('اتضافت ✨');
    }
    saveState();
    closeModal();
    renderAll();
  };
}

document.addEventListener('DOMContentLoaded', init);

/* ============================================================
   PWA: service worker registration
   ============================================================ */
if ('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  });
}
