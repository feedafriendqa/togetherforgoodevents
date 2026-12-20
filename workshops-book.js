(function () {
  var API = 'https://xbxagukdvgyaoqvbqoic.supabase.co/functions/v1/tfg-workshop-booking';
  var SLUG = 'voices-of-kindness';
  var INTERN = '';
  try { INTERN = new URLSearchParams(location.search).get('intern') || ''; } catch (e) {}
  var API2 = 'https://xbxagukdvgyaoqvbqoic.supabase.co/functions/v1/tfg-workshop-intern';
  var root = document.getElementById('bk');
  if (!root) return;

  var D = {
    en: {
      h: 'Book your place', sub: 'Tell us who is coming. We hold your places for 48 hours while you pay.',
      you: 'Your details', name: 'Your name', email: 'Email', phone: 'WhatsApp or phone',
      who: 'Who is coming?', count: 'Number of places', p: 'Participant', pname: 'Full name', dob: 'Date of birth', gender: 'Gender', choose: 'Choose',
      female: 'Female', male: 'Male', prefer_not: 'Prefer not to say',
      exp: 'Public speaking experience', none: 'No experience', little: 'A little', some: 'Some experience', experienced: 'Experienced',
      goals: 'What would you like to learn or achieve?', goalsph: 'For example: feel calmer on stage, speak at school, or present at work',
      places: 'places', place: 'place', total: 'Total', left: 'places left', full: 'This workshop is fully booked. Email us to join the waiting list:',
      rule: 'Payment is due within 48 hours of booking, by bank transfer or Fawran. If we have not received it by then, your booking is cancelled automatically.',
      btn: 'Book and get payment details', sending: 'Booking...', err: 'Something went wrong. Please try again, or email us.',
      thanks: 'Thank you, your places are held', ref: 'Booking reference', due: 'Please pay', by: 'by', emailed: 'We have emailed these details to', spam: 'If it does not arrive in a few minutes, please check your spam folder.',
      notemailed: 'We could not send the email, so please keep a note of the details below.',
      payh: 'How to pay', bank: 'Bank', accname: 'Account name', accno: 'Account number', swift: 'SWIFT code', fawtype: 'Fawran account type', corp: 'Corporate / Business', fawcr: 'Fawran CR number', payref: 'Payment reference',
      purpose: 'If your bank or app asks for a purpose, choose "Goods and Services".', cancel: 'Unpaid bookings are cancelled automatically after 48 hours.',
      agemin: 'Ages 14 and over.',
      free: 'Intern booking: free, no payment needed', freeBtn: 'Book my free place', freeTotal: 'Free', freeThanks: 'You are booked', freeMsg: 'Your place is confirmed and no payment is needed. We will email a confirmation shortly.', copy: 'Copy', copied: 'Copied', self: 'I am one of the participants', bankh: 'Bank transfer', fawh: 'Fawran', gs: 'Payments are for Goods and Services. If your bank or app asks for a purpose, please choose "Goods and Services".'
    },
    ar: {
      h: 'احجز مكانك', sub: 'أخبرنا من سيحضر. نحجز لك الأماكن لمدة 48 ساعة ريثما تدفع.',
      you: 'بياناتك', name: 'اسمك', email: 'البريد الإلكتروني', phone: 'واتساب أو هاتف',
      who: 'من سيحضر؟', count: 'عدد الأماكن', p: 'المشارك', pname: 'الاسم الكامل', dob: 'تاريخ الميلاد', gender: 'الجنس', choose: 'اختر',
      female: 'أنثى', male: 'ذكر', prefer_not: 'أفضّل عدم الذكر',
      exp: 'الخبرة في الخطابة أمام الجمهور', none: 'لا توجد خبرة', little: 'قليلة', some: 'خبرة متوسطة', experienced: 'خبرة جيدة',
      goals: 'ماذا تريد أن تتعلم أو تحقق؟', goalsph: 'مثال: أن أكون أكثر هدوءاً على المنصة، أو أن أتحدث في المدرسة، أو أن أقدّم في العمل',
      places: 'أماكن', place: 'مكان', total: 'الإجمالي', left: 'أماكن متبقية', full: 'اكتملت أماكن هذه الورشة. راسلنا للانضمام إلى قائمة الانتظار:',
      rule: 'الدفع مستحق خلال 48 ساعة من الحجز، بتحويل مصرفي أو فورًا. وإن لم يصلنا الدفع، يُلغى حجزك تلقائياً.',
      btn: 'احجز واحصل على تفاصيل الدفع', sending: 'جارٍ الحجز...', err: 'حدث خطأ. يرجى المحاولة مرة أخرى أو مراسلتنا.',
      thanks: 'شكراً لك، أماكنك محجوزة', ref: 'مرجع الحجز', due: 'يرجى دفع', by: 'قبل', emailed: 'أرسلنا هذه التفاصيل إلى', spam: 'إذا لم تصل خلال دقائق، يرجى فحص البريد غير الهام.',
      notemailed: 'تعذّر إرسال البريد، لذا يرجى الاحتفاظ بالتفاصيل أدناه.',
      payh: 'طريقة الدفع', bank: 'البنك', accname: 'اسم الحساب', accno: 'رقم الحساب', swift: 'رمز السويفت', fawtype: 'نوع حساب فورًا', corp: 'شركات / أعمال', fawcr: 'رقم السجل التجاري (فورًا)', payref: 'مرجع الدفع',
      purpose: 'إذا طلب تطبيقك أو بنكك الغرض، اختر «سلع وخدمات».', cancel: 'تُلغى الحجوزات غير المدفوعة تلقائياً بعد 48 ساعة.',
      agemin: 'لمن أعمارهم 14 سنة فأكثر.',
      free: 'حجز المتدربين: مجاني ولا حاجة للدفع', freeBtn: 'احجز مكاني المجاني', freeTotal: 'مجاني', freeThanks: 'تم حجزك', freeMsg: 'تم تأكيد مكانك ولا حاجة للدفع. سنرسل لك رسالة تأكيد قريباً.', copy: 'نسخ', copied: 'تم النسخ', self: 'أنا أحد المشاركين', bankh: 'تحويل مصرفي', fawh: 'فورًا', gs: 'المدفوعات مقابل سلع وخدمات. إذا طلب بنكك أو تطبيقك الغرض، يرجى اختيار «سلع وخدمات».'
    }
  };
  var PRICE = 150, LEFT = null, MAX = 6;
  var S = { name: '', email: '', phone: '', n: 1, ps: [{ name: '', dob: '', gender: '', experience: '', goals: '' }], self: false, done: null, busy: false, err: '' };

  function lang() { try { return localStorage.getItem('tfg-lang') === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; } }
  function T(k) { return D[lang()][k]; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fld(id, label, inner) { return '<label class="bf" for="' + id + '"><span>' + label + '</span>' + inner + '</label>'; }
  function inp(id, type, val, extra) { return '<input id="' + id + '" type="' + type + '" value="' + esc(val) + '" ' + (extra || '') + '>'; }
  function sel(id, val, opts) {
    return '<select id="' + id + '"><option value="">' + T('choose') + '</option>' + opts.map(function (o) { return '<option value="' + o + '"' + (val === o ? ' selected' : '') + '>' + T(o) + '</option>'; }).join('') + '</select>';
  }

  function render() {
    var ar = lang() === 'ar';
    root.setAttribute('dir', ar ? 'rtl' : 'ltr');
    if (S.done) { root.innerHTML = doneHtml(); return; }
    if (LEFT === 0) {
      root.innerHTML = '<div class="bk-card"><h3>' + T('h') + '</h3><p>' + T('full') + ' <a href="mailto:hello@togetherforgoodevents.com">hello@togetherforgoodevents.com</a></p></div>';
      return;
    }
    var h = '<form class="bk-card" id="bkf" novalidate autocomplete="on"><h3>' + T('h') + '</h3><p class="bk-sub">' + T('sub') + '</p>';
    h += '<div class="bk-sec">' + T('you') + '</div><div class="bk-g">';
    h += fld('bk-name', T('name'), inp('bk-name', 'text', S.name, 'autocomplete="name" maxlength="120"'));
    h += fld('bk-email', T('email'), inp('bk-email', 'email', S.email, 'autocomplete="email" maxlength="200" dir="ltr"'));
    h += fld('bk-phone', T('phone'), inp('bk-phone', 'tel', S.phone, 'autocomplete="tel" maxlength="40" dir="ltr"'));
    var cap = Math.min(MAX, LEFT == null ? MAX : LEFT), opts = '';
    for (var i = 1; i <= cap; i++) opts += '<option value="' + i + '"' + (S.n === i ? ' selected' : '') + '>' + i + '</option>';
    h += fld('bk-n', T('count'), '<select id="bk-n">' + opts + '</select>') + '</div><div class="bk-sec">' + T('who') + '</div>';
    h += '<label class="bk-self"><input type="checkbox" id="bk-self"' + (S.self ? ' checked' : '') + '> ' + T('self') + '</label>';
    for (var k = 0; k < S.n; k++) {
      var p = S.ps[k];
      h += '<div class="bk-p"><div class="bk-pt">' + T('p') + ' ' + (k + 1) + '</div><div class="bk-g">';
      h += fld('pn' + k, T('pname'), inp('pn' + k, 'text', p.name, 'data-k="' + k + '" data-f="name" maxlength="120"'));
      h += fld('pd' + k, T('dob'), inp('pd' + k, 'date', p.dob, 'data-k="' + k + '" data-f="dob" min="1920-01-01" max="' + new Date().toISOString().slice(0, 10) + '" dir="ltr"'));
      h += fld('pg' + k, T('gender'), sel('pg' + k, p.gender, ['female', 'male', 'prefer_not']).replace('<select ', '<select data-k="' + k + '" data-f="gender" '));
      h += fld('pe' + k, T('exp'), sel('pe' + k, p.experience, ['none', 'little', 'some', 'experienced']).replace('<select ', '<select data-k="' + k + '" data-f="experience" '));
      h += '</div>' + fld('pl' + k, T('goals'), '<textarea id="pl' + k + '" rows="2" maxlength="1500" data-k="' + k + '" data-f="goals" placeholder="' + esc(T('goalsph')) + '">' + esc(p.goals) + '</textarea>') + '</div>';
    }
    h += '<div class="bk-tot"><span>' + S.n + ' ' + (S.n === 1 ? T('place') : T('places')) + '</span><b>' + T('total') + ': ' + (S.n * PRICE) + ' QR</b></div>';
    if (LEFT != null && LEFT <= 10) h += '<div class="bk-left">' + LEFT + ' ' + T('left') + '</div>';
    h += '<input type="text" name="website" id="bk-hp" tabindex="-1" autocomplete="off" style="position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none" aria-hidden="true">';
    h += INTERN ? '<div class="bk-gs">' + T('free') + '</div>' : '<p class="bk-rule">' + T('rule') + '</p>';
    h += '<div class="bk-err" id="bk-err" role="alert">' + esc(S.err) + '</div>';
    h += '<button class="bk-btn" type="submit"' + (S.busy ? ' disabled' : '') + '>' + (S.busy ? T('sending') : (INTERN ? T('freeBtn') : T('btn'))) + '</button></form>';
    root.innerHTML = h;
  }

  function row(l, v, nc) { return '<div class="bk-r"><span>' + l + '</span><b dir="ltr">' + v + '</b>' + (nc ? '' : '<button type="button" class="bk-cp" data-copy="' + v + '">' + T('copy') + '</button>') + '</div>'; }
  function doneHtml() {
    var d = S.done;
    if (d.free) return '<div class="bk-card bk-ok"><h3>' + T('freeThanks') + '</h3><p>' + T('freeMsg') + '</p><p dir="ltr"><b>' + esc(S.email) + '</b></p></div>';
    var h = '<div class="bk-card bk-ok"><h3>' + T('thanks') + '</h3>';
    h += '<p class="bk-big">' + T('due') + ' ' + d.total_qar + ' QR ' + T('by') + ' ' + esc(d.pay_by_text) + '</p>';
    h += '<p>' + (d.emailed ? T('emailed') + ' <b dir="ltr">' + esc(S.email) + '</b>. ' + T('spam') : T('notemailed')) + '</p>';
    h += '<div class="bk-gs">' + T('gs') + '</div>';
    h += '<div class="bk-pay"><div class="bk-pt">' + T('bankh') + '</div>' + row(T('payref'), esc(d.ref)) + row(T('bank'), 'QNB', 1) + row(T('accname'), 'Together for Good Events') + row(T('accno'), '0250227446001') + row('IBAN', 'QA21QNBA000000000250227446001') + row(T('swift'), 'QNBAQAQAXXX') + '</div>';
    h += '<div class="bk-pay"><div class="bk-pt">' + T('fawh') + '</div>' + row(T('payref'), esc(d.ref)) + row(T('fawtype'), T('corp'), 1) + row(T('fawcr'), '229085') + '</div>';
    h += '<p class="bk-rule">' + T('cancel') + '</p></div>';
    return h;
  }

  function val(id) { var e = document.getElementById(id); return e ? e.value : ''; }
  root.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'bk-name') { S.name = t.value; if (S.self) { S.ps[0].name = t.value; var f0 = document.getElementById('pn0'); if (f0) f0.value = t.value; } } else if (t.id === 'bk-email') S.email = t.value; else if (t.id === 'bk-phone') S.phone = t.value;
    else if (t.getAttribute && t.getAttribute('data-k') != null) S.ps[+t.getAttribute('data-k')][t.getAttribute('data-f')] = t.value;
  });
  root.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'bk-self') {
      S.self = t.checked; if (t.checked) S.ps[0].name = S.name; render();
    } else if (t.id === 'bk-n') {
      S.n = +t.value;
      while (S.ps.length < S.n) S.ps.push({ name: '', dob: '', gender: '', experience: '', goals: '' });
      render();
    } else if (t.getAttribute && t.getAttribute('data-k') != null) S.ps[+t.getAttribute('data-k')][t.getAttribute('data-f')] = t.value;
  });
  root.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.classList || !t.classList.contains('bk-cp')) return;
    var v = t.getAttribute('data-copy'), done = function () { var o = t.textContent; t.textContent = T('copied'); t.classList.add('ok'); setTimeout(function () { t.textContent = T('copy'); t.classList.remove('ok'); }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, fb); else fb();
    function fb() { var a = document.createElement('textarea'); a.value = v; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (x) {} document.body.removeChild(a); }
  });
  root.addEventListener('submit', function (e) {
    e.preventDefault();
    if (S.busy) return;
    S.err = ''; S.busy = true; render();
    var body = {
      action: 'book', event_slug: SLUG, lang: lang(), contact_name: S.name, email: S.email, phone: S.phone,
      website: val('bk-hp'), participants: S.ps.slice(0, S.n).map(function (p) { return { name: p.name, dob: p.dob, gender: p.gender, experience: p.experience, goals: p.goals }; })
    };
    if (INTERN) body.code = INTERN;
    fetch(INTERN ? API2 : API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        S.busy = false;
        if (x.ok && x.j && x.j.ok) { S.done = x.j; render(); var c = document.getElementById('bk'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        else { S.err = (x.j && x.j.error) || T('err'); if (x.j && x.j.left != null) LEFT = x.j.left; render(); }
      })
      .catch(function () { S.busy = false; S.err = T('err'); render(); });
  });

  document.addEventListener('click', function (e) {
    var tg = e.target.closest && e.target.closest('[data-lang-toggle]');
    if (tg) setTimeout(render, 60);
  });

  render();
  fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'event', slug: SLUG }) })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (j && typeof j.left === 'number') { LEFT = j.left; if (j.price_qar) PRICE = j.price_qar; if (S.n > LEFT && LEFT > 0) S.n = LEFT; if (!S.done && !S.busy) render(); var el = document.getElementById('bk-left-top'); if (el) el.textContent = LEFT; }
    }).catch(function () {});
})();
