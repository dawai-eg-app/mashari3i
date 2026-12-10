/* مشاريعي — قايمة المشاريع وحالتها */
(function () {
  'use strict';

  var SECTIONS = [
    {
      id: 'control',
      name: 'برامج كنترول',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/></svg>',
      items: [
        { t: 'شيت الكنترول للصفين (أولى وتانية إعدادي)', st: 'جاهز', k: 'g',
          n: 'النسخة ٨ نهائية: المراجع، قاعدة «غ» الأوتوماتيك للمنقطعة، الشهادات وأرقام الجلوس، كشوف الراسبين، نسب الدور الثاني، تحليل التقديرات، أبجدة الأسماء، شهادة التقدير. الباقي عليك: رصد الدرجات وتجربة الطباعة.' },
        { t: 'الـ٥٣ خانة المش واضحة (رصد تانية إعدادي)', st: 'مستني منك', k: 'x',
          n: 'قايمة الخانات اللي مش واضحة جاهزة، ومستنية الأرقام منك لما ترجع المدرسة الأحد ١٣ ديسمبر.' },
        { t: 'الشيت الذكي (تطبيق شيت بدل ميكروسوفت)', st: 'مؤجل', k: 'x',
          n: 'الفكرة متسجلة، هنبدأ فيها لما تقولي.' }
      ]
    },
    {
      id: 'school',
      name: 'برامج مدرسية',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 12 4l8.5 4.5L12 13 3.5 8.5Z"/><path d="M7 11v4.2c0 1.6 2.2 2.8 5 2.8s5-1.2 5-2.8V11"/></svg>',
      items: [
        { t: 'شيت المستحقات (إكسل)', st: 'جاهز', k: 'g',
          n: 'سجل الدفعات، المستحقات، طريقة الاستخدام. المبالغ الافتراضية صفر عشان ينفع أي مدرس.' },
        { t: 'تطبيق المستحقات (على لينك)', st: 'جاهز', k: 'g',
          n: 'تسجيل الدفعة في ٣ لمسات، ويقولك ناقصك كام. فيه اسمك وصورتك ولينك صفحتك.' },
        { t: 'مصروفي (الدخل والمصروفات)', st: 'جاهز', k: 'g',
          n: 'مصروفات يومية وشهرية، مصادر دخل، وفاضل معاك في الشهر.' },
        { t: 'دليل المدرس + نوتة التحضير (أولى إعدادي)', st: 'واقف', k: 'x',
          n: 'مستني كلمة منك نبدأ.' },
        { t: 'تطبيق أدوات المدرس (زي البوست اللي بعتّه)', st: 'واقف', k: 'x',
          n: 'الفكرة متسجلة، محتاجة قرار منك.' },
        { t: 'كورس الإكسل للكنترول', st: 'تذكير ٢٠ ديسمبر', k: 'x',
          n: '' },
        { t: 'ملف الشغل الأسبوعي', st: 'بيتبعت كل سبت بالليل', k: 'o',
          n: '' }
      ]
    },
    {
      id: 'summary',
      name: 'تلخيص مواد',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5.5h9.5a3 3 0 0 1 3 3v10H7.5a3 3 0 0 1-3-3v-10Z"/><path d="M8 9.5h6M8 13h4"/></svg>',
      items: [
        { t: 'الفيزياء', st: 'شغال', k: 'o',
          n: '٢١ درس في ٨ فصول. خلص ٨ دروس كاملة، وشغال في الفصل الثالث (الحث الكهرومغناطيسي).' },
        { t: 'الكيمياء (عربي وإنجليزي)', st: 'جاهز', k: 'g',
          n: '٤٣٦٥ سؤال اختياري إنجليزي + ١٣٥ مقالي، والعربي مكتمل.' },
        { t: 'الأحياء (عربي وإنجليزي)', st: 'شغال', k: 'o',
          n: 'العربي ٢٩٥٧ سؤال، والإنجليزي ٢٩٥٠. بيكمّل الجزء المقالي.' },
        { t: 'العربي والجيولوجيا', st: 'مستني منك', k: 'x',
          n: 'محتاج كتب العربي والجيولوجيا والملازم على الدرايف.' },
        { t: 'نماذج الوزارة ٢٠٢٦/٢٠٢٧', st: 'تحت المراقبة', k: 'x',
          n: 'الوزارة لسه ما نشرتش نماذج الثانوي. أول ما تنزل هتتبعتلك.' }
      ]
    },
    {
      id: 'other',
      name: 'حاجات تانية',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8 14.5 9l5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4L9.5 9 12 3.8Z"/></svg>',
      items: [
        { t: 'تطبيق المصحفي', st: 'جاهز', k: 'g',
          n: 'وتصليح التجويد اتنشر.' },
        { t: 'السيرة النبوية للأطفال', st: 'جاهز', k: 'g',
          n: 'الحلقة ١٠ «زواج خديجة» جاهزة.' },
        { t: 'الكتابة', st: 'جاهز', k: 'g',
          n: 'ترجمة الفصل الأول من «العتبات الأرجوانية» وتقارير المسابقات جاهزة.' },
        { t: 'موقع العروض، خرائط القرآن، برنامج حماية الموبايل', st: 'واقف', k: 'x',
          n: 'واقفة على كلمة منك.' }
      ]
    }
  ];

  var LBL = { g: 'جاهز', o: 'شغال', x: 'واقف' };

  function el(id) { return document.getElementById(id); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function countOf(sec) {
    var c = { g: 0, o: 0, x: 0 };
    sec.items.forEach(function (it) { c[it.k] = (c[it.k] || 0) + 1; });
    return c;
  }
  function totalOf() {
    var t = 0; SECTIONS.forEach(function (s) { t += s.items.length; }); return t;
  }

  function renderHome() {
    var box = el('secList');
    box.innerHTML = SECTIONS.map(function (s) {
      var c = countOf(s);
      return '<button class="sec" type="button" data-sec="' + s.id + '">' +
        '<div class="top">' +
          '<span class="ic">' + s.icon + '</span>' +
          '<h2>' + esc(s.name) + '</h2>' +
          '<span class="go">‹</span>' +
        '</div>' +
        '<div class="counts">' +
          '<div class="c g"><div class="lbl"><span class="dot g"></span>جاهز</div><div class="v">' + ar(c.g) + '</div></div>' +
          '<div class="c o"><div class="lbl"><span class="dot o"></span>شغال</div><div class="v">' + ar(c.o) + '</div></div>' +
          '<div class="c x"><div class="lbl"><span class="dot x"></span>واقف</div><div class="v">' + ar(c.x) + '</div></div>' +
        '</div>' +
      '</button>';
    }).join('');
    el('tot').textContent = 'المشاريع كلها: ' + ar(totalOf()) + ' مشروع في ' + ar(SECTIONS.length) + ' أقسام';
  }

  function projectCard(it) {
    return '<div class="pcard">' +
      '<div class="hd"><h3>' + esc(it.t) + '</h3>' +
      '<span class="chip ' + it.k + '">' + esc(it.st) + '</span></div>' +
      (it.n ? '<p class="note">' + esc(it.n) + '</p>' : '') +
    '</div>';
  }

  function renderSection(id) {
    var s = null;
    SECTIONS.forEach(function (x) { if (x.id === id) s = x; });
    if (!s) { location.hash = '#/'; return; }
    var c = countOf(s);
    el('secName').textContent = s.name;
    el('secCount').textContent = ar(s.items.length) + ' مشروع · جاهز ' + ar(c.g) + ' · شغال ' + ar(c.o) + ' · واقف ' + ar(c.x);
    el('projList').innerHTML = s.items.map(projectCard).join('');
  }

  function renderSearch(q) {
    q = (q || '').trim();
    var res = el('searchRes');
    if (!q) {
      res.hidden = true; res.innerHTML = '';
      el('secList').hidden = false;
      el('tot').hidden = false;
      return;
    }
    var hits = [];
    SECTIONS.forEach(function (s) {
      s.items.forEach(function (it) {
        var hay = (it.t + ' ' + it.st + ' ' + (it.n || '') + ' ' + s.name);
        if (hay.indexOf(q) !== -1) hits.push({ s: s, it: it });
      });
    });
    el('secList').hidden = true;
    el('tot').hidden = true;
    res.hidden = false;
    res.innerHTML = hits.length
      ? '<div class="tot">' + ar(hits.length) + ' نتيجة</div>' + hits.map(function (h) {
          return '<div class="pcard"><div class="hd"><h3>' + esc(h.it.t) + '</h3>' +
            '<span class="chip ' + h.it.k + '">' + esc(h.it.st) + '</span></div>' +
            (h.it.n ? '<p class="note">' + esc(h.it.n) + '</p>' : '') +
            '<p class="note" style="margin-top:6px">' + esc(h.s.name) + '</p></div>';
        }).join('')
      : '<div class="empty">مفيش مشروع بالاسم ده</div>';
  }

  function route() {
    var h = location.hash || '#/';
    var m = h.match(/^#\/s\/([a-z]+)$/);
    if (m) {
      el('v-home').hidden = true;
      el('v-sec').hidden = false;
      el('back').classList.add('on');
      el('ttl').textContent = 'مشاريعي';
      renderSection(m[1]);
    } else {
      el('v-sec').hidden = true;
      el('v-home').hidden = false;
      el('back').classList.remove('on');
      el('ttl').textContent = 'مشاريعي';
      renderHome();
    }
    window.scrollTo(0, 0);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.sec') : null;
    if (b && b.dataset.sec) location.hash = '#/s/' + b.dataset.sec;
  });
  el('back').addEventListener('click', function () { location.hash = '#/'; });
  el('q').addEventListener('input', function () { renderSearch(this.value); });
  window.addEventListener('hashchange', route);

  renderHome();
  route();
})();
