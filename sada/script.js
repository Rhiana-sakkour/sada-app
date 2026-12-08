var $ = function (s) { return document.querySelector(s) };
var $$ = function (s) { return document.querySelectorAll(s) };
var h = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e };
var store = {
  get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch (e) { return d } },
  set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } }
};

var T = {
  ar: {
    app: 'صدى', search: 'ابحث في المحادثات', type: 'اكتب رسالة', online: 'متصل الآن', seen: 'آخر ظهور اليوم', typing: 'يكتب…',
    empty: 'اختر محادثة لتبدأ. اضغط على أي رسالة للرد أو التفاعل أو التعديل.', you: 'أنت', deleted: '🚫 تم حذف هذه الرسالة', edited: '(معدّلة)',
    editing: 'تعديل الرسالة', photoMsg: '📷 صورة', settings: 'الإعدادات', language: 'لغة التطبيق', theme: 'المظهر', light: 'نهاري ☀️', dark: 'ليلي 🌙',
    profile: 'الملف الشخصي', username: 'اسم المستخدم', bio: 'نبذة عني', photo: 'اختيار صورة من الجهاز', save: 'حفظ', cancel: 'إلغاء', close: 'إغلاق',
    addContact: 'إضافة جهة اتصال', cname: 'اسم الشخص', add: 'إضافة', exists: 'هذا الاسم موجود مسبقاً، فتحنا محادثته.', needName: 'اكتب اسماً أولاً.',
    sayhi: 'قل مرحباً 👋', noname: 'اضغط لإضافة اسمك', back: 'رجوع', emoji: 'الرموز التعبيرية', attach: 'إرفاق صورة', send: 'إرسال',
    nice: 'صورة جميلة! 😍', sorry: 'عذراً ما فهمت عليك', sorryEn: "Sorry, I didn't understand you."
  },
  en: {
    app: 'Sada', search: 'Search chats', type: 'Type a message', online: 'Online', seen: 'Last seen today', typing: 'typing…',
    empty: 'Pick a chat to start. Tap any message to reply, react or edit.', you: 'You', deleted: '🚫 This message was deleted', edited: '(edited)',
    editing: 'Editing message', photoMsg: '📷 Photo', settings: 'Settings', language: 'App language', theme: 'Appearance', light: 'Light ☀️', dark: 'Dark 🌙',
    profile: 'Profile', username: 'Username', bio: 'Bio', photo: 'Choose a photo from device', save: 'Save', cancel: 'Cancel', close: 'Close',
    addContact: 'Add contact', cname: 'Contact name', add: 'Add', exists: 'That name already exists, opened its chat.', needName: 'Enter a name first.',
    sayhi: 'Say hi 👋', noname: 'Tap to add your name', back: 'Back', emoji: 'Emoji', attach: 'Attach photo', send: 'Send',
    nice: 'Nice picture! 😍', sorry: 'عذراً ما فهمت عليك', sorryEn: "Sorry, I didn't understand you."
  }
};
var lang = store.get('lang', 'ar');
function t(k) { return T[lang][k] }

/* ---------- smart replies ---------- */
function norm(s) {
  return s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s']/gu, ' ').replace(/\s+/g, ' ').trim()
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1) }
var RAR = [
  ['sal', 'السلام عليكم(?: ورحمه الله(?: وبركاته)?)?', 'وعليكم السلام ورحمة الله وبركاته'],
  ['am', 'صباح الخير|صباح النور', 'صباح النور'],
  ['pm', 'مساء الخير|مساء النور', 'مساء النور'],
  ['hi', 'مرحبا|مرحبتين|اهلا|اهلين|هلا|هاي|هلو', 'أهلاً'],
  ['how', 'كيفك|كيف حالك|كيف الحال|كيف حالكم|شلونك|شو اخبارك|كيف اخبارك|اخبارك|كيف صحتك', 'بخير وأنت؟'],
  ['thx', 'شكرا|مشكور|ممنون|يعطيك العافيه|الله يعطيك العافيه', 'العفو، الله يعافيك 🌿'],
  ['name', 'ما اسمك|ما هو اسمك|شو اسمك|من انت|مين انت', function (m, c) { return 'اسمي ' + c.name }],
  ['bye', 'مع السلامه|الى اللقاء|باي|وداعا|بشوفك', 'مع السلامة، بحفظ الله 👋'],
  ['night', 'تصبح على خير|تصبحين على خير|تصبحون على خير', 'وأنت من أهله 🌙'],
  ['sorry', 'اسف|سامحني|عذرا', 'لا بأس، لا تقلق'],
  ['love', 'احبك|بحبك', 'وأنا أيضاً 😊'],
  ['doing', 'شو عم تعمل|شو بتعمل|شو عم تسوي|ماذا تفعل|ايش تسوي', 'أتحدث معك الآن 😄 وأنت؟'],
  ['cong', 'مبروك|عيد مبارك|كل عام وانتم بخير', 'الله يبارك فيك، وكل عام وأنت بخير 🎉'],
  ['fine', 'انا بخير|بخير|تمام|كويس|منيح|الحمد لله|الحمدلله', 'الحمد لله، دائماً بخير 🌿', 'low']
];
var REN = [
  ['gm', 'good morning|morning', function (m) { return 'Good morning!' }],
  ['ga', 'good afternoon', function () { return 'Good afternoon!' }],
  ['ge', 'good evening', function () { return 'Good evening!' }],
  ['gn', 'good night|goodnight', function () { return 'Good night, sleep well 🌙' }],
  ['hi', 'hi|hello|hey|hiya|howdy|yo', function (m) { return cap(m) }],
  ['how', "how are you|how are u|how r u|how's it going|how is it going|how have you been|how do you do|what's up|whats up|sup", function (m) { return /up$/.test(m) ? 'Not much, and you?' : "I'm fine, and you?" }],
  ['thx', 'thanks|thank you|thx|many thanks', function () { return "You're welcome!" }],
  ['name', "what's your name|whats your name|what is your name|who are you", function (m, c) { return 'My name is ' + c.name + '.' }],
  ['bye', 'bye|goodbye|see you|see ya|take care|cya', function () { return 'Goodbye, take care! 👋' }],
  ['sorry', 'sorry|my bad|apologies', function () { return "No problem, don't worry." }],
  ['love', 'i love you|love you', function () { return 'Aww, thank you 😊' }],
  ['doing', 'what are you doing|what r u doing|wyd', function () { return 'Just chatting with you 😄 You?' }],
  ['cong', 'congratulations|congrats|happy birthday|happy new year|merry christmas', function () { return 'Thank you so much! 🎉' }],
  ['fine', "i'm fine|im fine|i am fine|i'm good|im good|i am good|i'm great|not bad|doing well|fine|good|great", function () { return 'Glad to hear that! 😊' }, 'low']
];
function run(rules, s, c) {
  var found = [], low = null;
  rules.forEach(function (r) {
    var m = new RegExp('(?:^| )(' + r[1] + ')(?= |$)').exec(s); if (!m) return;
    var out = typeof r[2] === 'function' ? r[2](m[1], c) : r[2];
    if (r[3]) { low = out } else found.push({ i: m.index, o: out });
  });
  if (!found.length && low) return low;
  found.sort(function (a, b) { return a.i - b.i });
  return found.slice(0, 2).map(function (f) { return f.o }).join(found.length > 1 ? '، ' : '') || null;
}
function smart(text, c) {
  var ar = (text.match(/[\u0600-\u06FF]/g) || []).length, en = (text.match(/[A-Za-z]/g) || []).length;
  var other = /[^\p{L}\p{N}\s\p{P}\p{S}]|(?![\u0600-\u06FF A-Za-z])\p{L}/u.test(text.replace(/[\u064B-\u0652\u0640\uFE0F\u200D]/g, ''));
  if (!ar && !en) { return /[\p{L}]/u.test(text) ? T.ar.sorry : '😊' }
  if (other) return T.ar.sorry;
  var s = norm(text);
  if (ar >= en) { return run(RAR, s, c) || T.ar.sorry }
  return run(REN, s, c) || T.en.sorryEn;
}

/* ---------- data ---------- */
var now = Date.now(), MIN = 60000, COLORS = ['#0e5a61', '#b8572e', '#5a4a9a', '#2f7d4f', '#a23b72', '#3a6ea5'];
function seed() {
  return [
    {
      id: 1, name: 'ليلى', color: COLORS[0], online: true, unread: 0, t: now, msgs: [
        { id: 1, from: 'them', text: 'صباح الخير! هل جهزت عرض المشروع؟', t: now - 90 * MIN },
        { id: 2, from: 'me', text: 'تقريباً، بقي لي ترتيب الشرائح', t: now - 80 * MIN, read: true },
        { id: 3, from: 'them', text: 'ممتاز، أرسله لي حين تنتهي 🙌', t: now - 78 * MIN }]
    },
    {
      id: 2, name: 'Sam', color: COLORS[1], online: false, unread: 1, t: now, msgs: [
        { id: 1, from: 'them', text: 'Did you see the new HTML & CSS exercise?', t: now - 25 * MIN }]
    },
    {
      id: 3, name: 'فريق التخرج', color: COLORS[2], online: true, unread: 0, t: now, msgs: [
        { id: 1, from: 'them', text: 'اجتماع الخميس الساعة العاشرة، لا تنسوا التقرير.', t: now - 26 * 60 * MIN }]
    }
  ]
}
var chats = store.get('chats', null) || seed(), active = null, replyTo = null, editing = null;
var profile = store.get('profile', { name: '', bio: '', img: '' });
function save() { store.set('chats', chats) }
function fmt(ts) { return new Date(ts).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' }) }
function last(c) { var a = c.msgs.filter(function (m) { return !m.del }); return a[a.length - 1] || { t: 0, text: '' } }
function when(c) { return last(c).t || c.t || 0 }
function paint(el, name, color, img, dot) {
  el.textContent = ''; el.style.backgroundImage = img ? 'url(' + img + ')' : ''; el.style.background = img ? '' : color;
  if (img) { el.style.backgroundImage = 'url(' + img + ')' } else el.textContent = (name || '?').trim().charAt(0).toUpperCase();
  if (dot) el.append(h('i'));
}
function shrink(file, max, cb) {
  var rd = new FileReader(); rd.onload = function () {
    var im = new Image(); im.onload = function () {
      var s = Math.min(1, max / Math.max(im.width, im.height)), cv = document.createElement('canvas');
      cv.width = im.width * s; cv.height = im.height * s; cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      cb(cv.toDataURL('image/jpeg', .75))
    }; im.src = rd.result
  }; rd.readAsDataURL(file);
}

/* ---------- rendering ---------- */
function renderList() {
  var q = $('#q').value.trim().toLowerCase(), box = $('#list'); box.innerHTML = '';
  chats.filter(function (c) { return c.name.toLowerCase().indexOf(q) > -1 })
    .sort(function (a, b) { return when(b) - when(a) }).forEach(function (c) {
      var m = last(c), r = h('div', 'row' + (c === active ? ' on' : '')), av = h('div', 'av'); paint(av, c.name, c.color, c.img, c.online);
      var prev = c.typing ? t('typing') : (m.img && !m.text ? t('photoMsg') : (m.from === 'me' ? t('you') + ': ' : '') + (m.text || t('sayhi')));
      var mid = h('div', 'mid'), sp = h('span', 0, prev); sp.dir = 'auto'; mid.append(h('b', 0, c.name), sp);
      var end = h('div', 'end'); end.append(h('time', 0, m.t ? fmt(m.t) : ''));
      if (c.unread) end.append(h('span', 'badge', c.unread));
      r.append(av, mid, end); r.onclick = function () { openChat(c) }; box.append(r);
    });
}
function setStatus() { $('#hstat').textContent = active.typing ? t('typing') : (active.online ? t('online') : t('seen')) }
function openChat(c) {
  active = c; c.unread = 0; save(); cancelMode();
  $('#app').classList.add('open'); $('#hname').textContent = c.name; paint($('#hav'), c.name, c.color, c.img, c.online);
  setStatus(); renderMsgs(); renderList();
}
function renderMsgs() {
  var box = $('#msgs'), day = ''; box.innerHTML = '';
  if (!active.msgs.length) box.append(h('div', 'hint', t('sayhi')));
  active.msgs.forEach(function (m) {
    var d = new Date(m.t).toDateString();
    if (d !== day) { day = d; box.append(h('div', 'day', new Date(m.t).toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' }))) }
    var e = h('div', 'msg ' + (m.from === 'me' ? 'me' : 'them'));
    if (m.del) { e.classList.add('del'); e.append(h('div', 'txt', t('deleted'))) }
    else {
      if (m.reply) { var q = h('div', 'quote'), qs = h('span', 0, m.reply.text); qs.dir = 'auto'; q.append(h('b', 0, m.reply.from === 'me' ? t('you') : active.name), qs); e.append(q) }
      if (m.img) { var im = h('img'); im.src = m.img; im.alt = ''; e.append(im) }
      if (m.text) { var tx = h('div', 'txt', m.text); tx.dir = 'auto'; e.append(tx) }
    }
    var meta = h('div', 'meta', fmt(m.t) + (m.edited && !m.del ? ' ' + t('edited') : ''));
    if (m.from === 'me' && !m.del) { meta.append(' '); meta.append(h('span', m.read ? 'rd' : '', m.read ? '✓✓' : '✓')) }
    e.append(meta);
    if (m.react && !m.del) e.append(h('div', 'react', m.react));
    if (!m.del) {
      var tl = h('div', 'tools'), btns = [['❤️', 'r'], ['👍', 'r'], ['😂', 'r'], ['↩', 'reply']];
      if (m.from === 'me' && m.text) btns.push(['✏️', 'edit']);
      if (m.from === 'me') btns.push(['🚫', 'wipe']);
      btns.push(['⧉', 'copy'], ['🗑', 'del']);
      btns.forEach(function (b) { var x = h('button', 0, b[0]); x.onclick = function (ev) { ev.stopPropagation(); act(m, b[1], b[0]) }; tl.append(x) });
      e.append(tl);
    }
    e.onclick = function () {
      var was = e.classList.contains('sel');
      box.querySelectorAll('.sel').forEach(function (n) { n.classList.remove('sel') });
      if (!was && !m.del) e.classList.add('sel')
    };
    box.append(e);
  });
  if (active.typing) { var ty = h('div', 'typing'); ty.append(h('i'), h('i'), h('i')); box.append(ty) }
  box.scrollTop = box.scrollHeight;
}
function cancelMode() { replyTo = null; if (editing) { editing = null; $('#inp').value = ''; grow() } $('#rbar').classList.remove('on') }
function act(m, k, ic) {
  if (k === 'r') { m.react = (m.react === ic ? '' : ic) }
  else if (k === 'reply') { cancelMode(); replyTo = { from: m.from, text: m.text || t('photoMsg') }; $('#rtxt').textContent = replyTo.text; $('#rbar').classList.add('on'); $('#inp').focus() }
  else if (k === 'edit') { cancelMode(); editing = m; $('#inp').value = m.text; grow(); $('#rtxt').textContent = '✏️ ' + t('editing') + ': ' + m.text; $('#rbar').classList.add('on'); $('#inp').focus() }
  else if (k === 'copy') { try { navigator.clipboard.writeText(m.text || '') } catch (e) { } }
  else if (k === 'wipe') { m.del = true; m.text = ''; m.img = null; m.reply = null; m.react = '' }
  else if (k === 'del') { if (editing === m) cancelMode(); active.msgs = active.msgs.filter(function (x) { return x !== m }) }
  save(); renderMsgs(); renderList();
}
function push(c, from, text, img) {
  var m = { id: Date.now() + Math.random(), from: from, text: text, img: img || null, t: Date.now() };
  if (from === 'me' && replyTo) { m.reply = replyTo; replyTo = null; $('#rbar').classList.remove('on') }
  c.msgs.push(m); return m;
}
function send(text, img) {
  text = (text || '').trim(); if (!active || (!text && !img)) return;
  var c = active;
  if (editing) { editing.text = text; editing.edited = true; editing = null; $('#rbar').classList.remove('on'); $('#inp').value = ''; grow(); save(); renderMsgs(); renderList(); return }
  push(c, 'me', text, img); save(); $('#inp').value = ''; grow(); renderMsgs(); renderList();
  var ans = text ? smart(text, c) : t('nice');
  setTimeout(function () { c.typing = true; if (c === active) { setStatus(); renderMsgs() } renderList() }, 500);
  setTimeout(function () {
    c.typing = false; c.msgs.forEach(function (m) { if (m.from === 'me') m.read = true });
    push(c, 'them', ans);
    if (c !== active) c.unread = (c.unread || 0) + 1;
    save(); if (c === active) { setStatus(); renderMsgs() } renderList();
  }, 1600 + Math.random() * 1400);
}
function grow() { var i = $('#inp'); i.style.height = 'auto'; i.style.height = Math.min(i.scrollHeight, 120) + 'px' }

/* ---------- settings, theme, language ---------- */
function isDark() { var d = document.documentElement.dataset.theme; return d ? d === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches }
function setTheme(v) { document.documentElement.dataset.theme = v; store.set('theme', v); segs() }
function setLang(v) { lang = v; store.set('lang', v); applyLang() }
function segs() {
  $$('#slang button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === lang) });
  $$('#sth button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === (isDark() ? 'dark' : 'light')) });
}
function paintMe() { paint($('#me'), profile.name || '?', COLORS[0], profile.img); $('#myname').textContent = profile.name ? '@' + profile.name : t('noname') }
function applyLang() {
  var d = document.documentElement; d.lang = lang; d.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = t('app');
  $$('[data-i]').forEach(function (e) { e.textContent = t(e.dataset.i) });
  $$('[data-p]').forEach(function (e) { e.placeholder = t(e.dataset.p) });
  $$('[data-a]').forEach(function (e) { e.title = t(e.dataset.a); e.setAttribute('aria-label', t(e.dataset.a)) });
  segs(); paintMe(); renderList(); if (active) { setStatus(); renderMsgs() }
  if ($('#rbar').classList.contains('on') && editing) $('#rtxt').textContent = '✏️ ' + t('editing') + ': ' + editing.text;
}
function open(id) { $(id).classList.add('on') }
function closeAll() { $$('.ov').forEach(function (o) { o.classList.remove('on') }) }

function init() {
  var emo = $('#emo');
  '😀 😂 😍 🥰 😎 🤔 😢 😡 👍 👏 🙏 🔥 ❤️ 🎉 ✅ 💡 🚀 ☕ 🌿 ⭐ 📌 😴 🤝 🙌'.split(' ').forEach(function (e) {
    var b = h('button', 0, e); b.onclick = function () { var i = $('#inp'); i.value += e; i.focus() }; emo.append(b)
  });
  $('#eb').onclick = function () { emo.classList.toggle('on') };
  $('#send').onclick = function () { send($('#inp').value) };
  $('#inp').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(this.value) } });
  $('#inp').addEventListener('input', grow);
  $('#q').addEventListener('input', renderList);
  $('#rx').onclick = cancelMode;
  $('#back').onclick = function () { cancelMode(); $('#app').classList.remove('open'); active = null; renderList() };
  $('#ab').onclick = function () { $('#file').click() };
  $('#file').addEventListener('change', function () { var f = this.files[0]; this.value = ''; if (f) shrink(f, 560, function (d) { send($('#inp').value, d) }) });

  var th = store.get('theme', null); if (th) document.documentElement.dataset.theme = th;
  $('#theme').onclick = function () { setTheme(isDark() ? 'light' : 'dark') };
  $('#setb').onclick = function () { segs(); open('#mset') };
  $$('#slang button').forEach(function (b) { b.onclick = function () { setLang(b.dataset.v) } });
  $$('#sth button').forEach(function (b) { b.onclick = function () { setTheme(b.dataset.v) } });
  $$('[data-close]').forEach(function (b) { b.onclick = closeAll });
  $$('.ov').forEach(function (o) { o.addEventListener('click', function (e) { if (e.target === o) closeAll() }) });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll() });

  var pimg = '';
  function pshow() { paint($('#pav'), $('#pname').value || '?', COLORS[0], pimg) }
  $('#me').onclick = function () { $('#pname').value = profile.name; $('#pbio').value = profile.bio; pimg = profile.img; pshow(); open('#mprof') };
  $('#pname').addEventListener('input', pshow);
  $('#pph').onclick = function () { $('#pfile').click() };
  $('#pfile').addEventListener('change', function () { var f = this.files[0]; this.value = ''; if (f) shrink(f, 220, function (d) { pimg = d; pshow() }) });
  $('#psave').onclick = function () { profile = { name: $('#pname').value.trim(), bio: $('#pbio').value.trim(), img: pimg }; store.set('profile', profile); paintMe(); closeAll() };

  $('#addb').onclick = function () { $('#cname').value = ''; $('#cerr').textContent = ''; open('#madd'); $('#cname').focus() };
  function addContact() {
    var n = $('#cname').value.trim(); if (!n) { $('#cerr').textContent = t('needName'); return }
    var ex = chats.filter(function (c) { return c.name.toLowerCase() === n.toLowerCase() })[0];
    if (ex) { $('#cerr').textContent = t('exists'); closeAll(); openChat(ex); return }
    var c = { id: Date.now(), name: n, color: COLORS[chats.length % COLORS.length], online: true, unread: 0, t: Date.now(), msgs: [] };
    chats.push(c); save(); closeAll(); openChat(c);
  }
  $('#cadd').onclick = addContact;
  $('#cname').addEventListener('keydown', function (e) { if (e.key === 'Enter') addContact() });
  applyLang();
}
init();
