(() => {
'use strict';
const C = window.SITE, M = window.MENU;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DATA = { categories: M.categories, items: M.items, packages: M.packages, codes: M.codes };
const $ = s => document.querySelector(s);

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

let lang = store.get('gh-lang', 'en');
let cart = store.get('gh-cart', []);
let F = store.get('gh-form', {});   // what the customer typed at checkout
let code = null;                    // applied discount code
let codeMsg = '';
let cat = 'all';
let errors = {};
let lastOrder = null;
let placing = false;

/* ---------- words ---------- */
const T = {
  en: {
    preview: 'Preview: the menu and prices below are samples. The real menu is coming soon.',
    kicker: 'Healthy food delivery · Dhaka',
    heroWords: 'Eat|smart.|Live|*healthy.',
    heroSub: 'Fresh meals and meal packages from our own kitchen, delivered to your door every day.',
    ctaPackages: 'See meal packages', ctaMenu: 'Order from the menu',
    ring: 'Banani • Gulshan • Baridhara • Fresh every day • ',
    navPackages: 'Packages', navMenu: 'Menu',
    menuLead: 'Single meals for today or later. Calories on every dish.',
    footBig: 'Eat better.|*Feel better.|Live better.',
    deliverTo: 'We deliver to', deliveryFee: 'Delivery', hours: 'Delivery times',
    breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner',
    tabPackages: 'Meal packages', tabMenu: 'Menu',
    pkgTitle: 'Meal packages', pkgLead: 'Order a plan and we cook for you every day. Pay half now, the rest on the first delivery.',
    menuTitle: 'Menu', all: 'All',
    days: '{n} days', kcal: '{n} kcal', perDay: 'per day',
    add: 'Add', choose: 'Choose', priceSoon: 'Price coming soon', priceCall: 'We will call you with the price',
    viewOrder: 'View order', clearOrder: 'Clear order', cleared: 'Order cleared', undo: 'Undo', nItems: '{n} items', oneItem: '1 item',
    added: 'Added to your order',
    startDate: 'When do you want it to start?',
    goal: 'Your goal', goalLose: 'Lose weight', goalMuscle: 'Build muscle', goalHealthy: 'Stay healthy',
    kcalDay: 'How many calories a day?', kcalHint: 'Write a number, or leave it empty if you are not sure.',
    allergy: 'Foods you cannot eat (allergies)', allergyHint: 'Optional',
    addToOrder: 'Add to order',
    swipe: 'Swipe or tap the arrows to see more', prevPkg: 'Previous package', nextPkg: 'Next package', payHalfShort: 'Pay half ({a}) to start, the rest on the first delivery.',
    yourOrder: 'Your order', deliveryDetails: 'Delivery details', haveCode: 'Have a discount code?', bill: 'Your bill', empty: 'Your order is empty.', browse: 'See the menu',
    remove: 'Remove', starts: 'Starts {d}',
    details: 'Your details', name: 'Your name', phone: 'Phone number', phoneHint: 'We call this number if we need to.',
    area: 'Area', chooseArea: 'Choose your area', address: 'Full address', addressHint: 'House, road, block, flat, and a landmark',
    when: 'When should we deliver?', day: 'Day', time: 'Time', today: 'Today', tomorrow: 'Tomorrow',
    noSlots: 'No delivery times left. Please choose another day.',
    notes: 'Anything we should know?', optional: 'Optional',
    codeLabel: 'Discount code', apply: 'Apply', codeOk: 'Code applied', codeBad: 'This code does not work', codeRemove: 'Remove code',
    food: 'Food', packages: 'Packages', discount: 'Discount', delivery: 'Delivery', included: 'Included', total: 'Total',
    howPay: 'How will you pay?', cod: 'Cash when the food arrives', wallet: '{w}',
    payHalf: 'Pay half now by {w}: {a}', payRest: 'The rest ({a}) is paid on the first delivery.',
    step1: 'Open {w} and choose Make Payment.', step2: 'Merchant number: {n}', step3: 'Amount: {a}', step4: 'In Reference, write your phone number.',
    txn: 'Transaction ID', txnHint: 'You get it in the payment message. Not paid yet? Leave it empty, we will call you.',
    place: 'Place order', placing: 'Placing your order...',
    eName: 'Please write your name.', ePhone: 'Please write a phone number like 01712345678.', eArea: 'Please choose your area.',
    eAddress: 'Please write your address.', eTime: 'Please choose a delivery time.', eStart: 'Please choose a start day.', eFix: 'Please fix the boxes marked in red.',
    thanks: 'Thank you!', orderNo: 'Your order number is {id}',
    lastStep: 'One last step: send your order to us on WhatsApp so we can confirm it.',
    sendWa: 'Send order on WhatsApp', orCall: 'Or call us: {p}', newOrder: 'Start a new order',
    callUs: 'Call us', messageUs: 'Message us', facebook: 'Facebook page', close: 'Close',
    footNote: 'Healthy meals cooked fresh in our own kitchen.'
  },
  bn: {
    preview: 'প্রিভিউ: নিচের মেনু ও দাম নমুনা। আসল মেনু শিগগিরই আসছে।',
    kicker: 'স্বাস্থ্যকর খাবার ডেলিভারি · ঢাকা',
    heroWords: 'স্মার্ট খান।|*সুস্থ থাকুন।',
    heroSub: 'আমাদের নিজস্ব রান্নাঘরের তাজা খাবার ও মিল প্যাকেজ, প্রতিদিন পৌঁছে যাবে আপনার দরজায়।',
    ctaPackages: 'মিল প্যাকেজ দেখুন', ctaMenu: 'মেনু থেকে অর্ডার করুন',
    ring: 'বনানী • গুলশান • বারিধারা • প্রতিদিন তাজা • ',
    navPackages: 'প্যাকেজ', navMenu: 'মেনু',
    menuLead: 'আজ বা পরে খাওয়ার জন্য একক খাবার। প্রতিটি খাবারে ক্যালরি লেখা।',
    footBig: 'ভালো খান।|*ভালো থাকুন।',
    deliverTo: 'ডেলিভারি এলাকা', deliveryFee: 'ডেলিভারি চার্জ', hours: 'ডেলিভারির সময়',
    breakfast: 'সকালের নাশতা', lunch: 'দুপুরের খাবার', dinner: 'রাতের খাবার',
    tabPackages: 'মিল প্যাকেজ', tabMenu: 'মেনু',
    pkgTitle: 'মিল প্যাকেজ', pkgLead: 'একটি প্ল্যান অর্ডার করুন, আমরা প্রতিদিন আপনার জন্য রান্না করব। এখন অর্ধেক দিন, বাকিটা প্রথম ডেলিভারিতে।',
    menuTitle: 'মেনু', all: 'সব',
    days: '{n} দিন', kcal: '{n} ক্যালরি', perDay: 'প্রতিদিন',
    add: 'যোগ করুন', choose: 'বেছে নিন', priceSoon: 'দাম শিগগিরই জানানো হবে', priceCall: 'দাম জানাতে আমরা আপনাকে ফোন করব',
    viewOrder: 'অর্ডার দেখুন', clearOrder: 'অর্ডার মুছুন', cleared: 'অর্ডার মুছে ফেলা হয়েছে', undo: 'ফিরিয়ে আনুন', nItems: '{n}টি আইটেম', oneItem: '১টি আইটেম',
    added: 'অর্ডারে যোগ হয়েছে',
    startDate: 'কবে থেকে শুরু করতে চান?',
    goal: 'আপনার লক্ষ্য', goalLose: 'ওজন কমানো', goalMuscle: 'মাসল বাড়ানো', goalHealthy: 'সুস্থ থাকা',
    kcalDay: 'প্রতিদিন কত ক্যালরি?', kcalHint: 'একটি সংখ্যা লিখুন, না জানলে খালি রাখুন।',
    allergy: 'যেসব খাবার খেতে পারেন না (অ্যালার্জি)', allergyHint: 'ঐচ্ছিক',
    addToOrder: 'অর্ডারে যোগ করুন',
    swipe: 'আরও দেখতে সোয়াইপ করুন বা তীরে চাপুন', prevPkg: 'আগের প্যাকেজ', nextPkg: 'পরের প্যাকেজ', payHalfShort: 'শুরু করতে অর্ধেক ({a}) দিন, বাকিটা প্রথম ডেলিভারিতে।',
    yourOrder: 'আপনার অর্ডার', deliveryDetails: 'ডেলিভারির তথ্য', haveCode: 'ডিসকাউন্ট কোড আছে?', bill: 'আপনার বিল', empty: 'আপনার অর্ডারে এখনো কিছু নেই।', browse: 'মেনু দেখুন',
    remove: 'বাদ দিন', starts: 'শুরু {d}',
    details: 'আপনার তথ্য', name: 'আপনার নাম', phone: 'ফোন নম্বর', phoneHint: 'দরকার হলে আমরা এই নম্বরে ফোন করব।',
    area: 'এলাকা', chooseArea: 'এলাকা বেছে নিন', address: 'পুরো ঠিকানা', addressHint: 'বাড়ি, রোড, ব্লক, ফ্ল্যাট এবং কাছের কোনো চিহ্ন',
    when: 'কখন ডেলিভারি দেব?', day: 'দিন', time: 'সময়', today: 'আজ', tomorrow: 'আগামীকাল',
    noSlots: 'এই দিনে আর ডেলিভারির সময় নেই। অন্য দিন বেছে নিন।',
    notes: 'আমাদের কিছু জানাতে চান?', optional: 'ঐচ্ছিক',
    codeLabel: 'ডিসকাউন্ট কোড', apply: 'প্রয়োগ করুন', codeOk: 'কোড প্রয়োগ হয়েছে', codeBad: 'এই কোডটি কাজ করছে না', codeRemove: 'কোড বাদ দিন',
    food: 'খাবার', packages: 'প্যাকেজ', discount: 'ছাড়', delivery: 'ডেলিভারি', included: 'অন্তর্ভুক্ত', total: 'মোট',
    howPay: 'কীভাবে পেমেন্ট করবেন?', cod: 'খাবার পৌঁছালে নগদে', wallet: '{w}',
    payHalf: 'এখন {w} দিয়ে অর্ধেক দিন: {a}', payRest: 'বাকি ({a}) প্রথম ডেলিভারিতে দেবেন।',
    step1: '{w} অ্যাপ খুলে Make Payment বেছে নিন।', step2: 'মার্চেন্ট নম্বর: {n}', step3: 'পরিমাণ: {a}', step4: 'Reference-এ আপনার ফোন নম্বর লিখুন।',
    txn: 'ট্রানজ্যাকশন আইডি', txnHint: 'পেমেন্টের মেসেজে পাবেন। এখনো পেমেন্ট করেননি? খালি রাখুন, আমরা ফোন করব।',
    place: 'অর্ডার করুন', placing: 'অর্ডার হচ্ছে...',
    eName: 'আপনার নাম লিখুন।', ePhone: '01712345678-এর মতো একটি ফোন নম্বর লিখুন।', eArea: 'আপনার এলাকা বেছে নিন।',
    eAddress: 'আপনার ঠিকানা লিখুন।', eTime: 'ডেলিভারির সময় বেছে নিন।', eStart: 'শুরুর দিন বেছে নিন।', eFix: 'লাল দাগ দেওয়া ঘরগুলো ঠিক করুন।',
    thanks: 'ধন্যবাদ!', orderNo: 'আপনার অর্ডার নম্বর {id}',
    lastStep: 'শেষ ধাপ: অর্ডারটি নিশ্চিত করতে আমাদের হোয়াটসঅ্যাপে পাঠান।',
    sendWa: 'হোয়াটসঅ্যাপে অর্ডার পাঠান', orCall: 'অথবা ফোন করুন: {p}', newOrder: 'নতুন অর্ডার করুন',
    callUs: 'ফোন করুন', messageUs: 'মেসেজ করুন', facebook: 'ফেসবুক পেজ', close: 'বন্ধ করুন',
    footNote: 'আমাদের নিজস্ব রান্নাঘরে তাজা রান্না করা স্বাস্থ্যকর খাবার।'
  }
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (k, v = {}) => String(T[lang][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const L = (o, f) => (lang === 'bn' && o[f + '_bn']) ? o[f + '_bn'] : (o[f + '_en'] || o[f] || '');
const loc = () => lang === 'bn' ? 'bn-BD' : 'en-GB';
const num = n => lang === 'bn' ? Number(n).toLocaleString('bn-BD') : Number(n).toLocaleString('en-IN');
const tk = n => '৳' + num(n);
const tkEn = n => 'Tk ' + Number(n).toLocaleString('en-IN');
const hasPrice = p => typeof p.price === 'number' && p.price > 0;
const phoneShow = p => p.replace(/^\+?880/, '0').replace(/^(\d{5})(\d+)$/, '$1-$2');

/* ---------- dates ---------- */
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
function dayName(d, en) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const diff = Math.round((d - today) / 864e5);
  const date = d.toLocaleDateString(en ? 'en-GB' : loc(), { weekday: 'short', day: 'numeric', month: 'short' });
  if (en) return date;
  return diff === 0 ? `${t('today')}, ${date}` : diff === 1 ? `${t('tomorrow')}, ${date}` : date;
}
const timeName = (d, en) => d.toLocaleTimeString(en ? 'en-US' : (lang === 'bn' ? 'bn-BD' : 'en-US'), { hour: 'numeric', minute: '2-digit' });
function days(from, to) {
  const out = [], d0 = new Date(); d0.setHours(0, 0, 0, 0);
  for (let i = from; i <= to; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); out.push(d); }
  return out;
}
function slots(dayStr) {
  const d = fromYmd(dayStr), earliest = Date.now() + C.leadMinutes * 6e4, out = [];
  for (const m of C.meals) {
    const [fh, fm] = m.from.split(':').map(Number), [th, tm] = m.to.split(':').map(Number);
    for (let x = fh * 60 + fm; x < th * 60 + tm; x += C.slotMinutes) {
      const s = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(x / 60), x % 60);
      if (s.getTime() >= earliest) out.push({ meal: m.id, at: s, key: ymd(s) + 'T' + String(s.getHours()).padStart(2, '0') + ':' + String(s.getMinutes()).padStart(2, '0') });
    }
  }
  return out;
}
const orderDays = () => days(0, C.daysAhead).filter(d => slots(ymd(d)).length);
function mealWindow(m) {
  const part = s => { const [h, mi] = s.split(':').map(Number); return { h12: h % 12 || 12, mi, pm: h >= 12 }; };
  const a = part(m.from), b = part(m.to);
  const f = x => num(x.h12) + (x.mi ? ':' + (lang === 'bn' ? num(String(x.mi).padStart(2, '0')).replace(/,/g, '') : String(x.mi).padStart(2, '0')) : '');
  if (lang === 'bn') return `${f(a)}টা – ${f(b)}টা`;
  return a.pm === b.pm ? `${f(a)}–${f(b)} ${b.pm ? 'pm' : 'am'}` : `${f(a)} ${a.pm ? 'pm' : 'am'} – ${f(b)} ${b.pm ? 'pm' : 'am'}`;
}

/* ---------- data ---------- */
const findItem = id => DATA.items.find(x => x.id === id);
const findPkg = id => DATA.packages.find(x => x.id === id);
const find = l => l.kind === 'item' ? findItem(l.id) : findPkg(l.id);
const qtyOf = id => (cart.find(l => l.kind === 'item' && l.id === id) || {}).qty || 0;
const save = () => { store.set('gh-cart', cart); store.set('gh-form', F); };
const hasItems = () => cart.some(l => l.kind === 'item');
const hasPkgs = () => cart.some(l => l.kind === 'package');

function validCode(s) {
  const c = DATA.codes.find(x => String(x.code).toUpperCase() === String(s).trim().toUpperCase());
  if (!c) return null;
  if (c.expires && c.expires < ymd(new Date())) return null;
  return c;
}

function totals() {
  let items = 0, pkgs = 0, unpriced = false;
  for (const l of cart) {
    const p = find(l); if (!p) continue;
    if (!hasPrice(p)) { unpriced = true; continue; }
    if (l.kind === 'item') items += p.price * l.qty; else pkgs += p.price * l.qty;
  }
  let dI = 0, dP = 0;
  if (code) {
    const ap = code.applies || 'all';
    const elig = ap === 'items' ? items : ap === 'packages' ? pkgs : items + pkgs;
    if (elig > 0) {
      const d = code.type === 'percent' ? Math.round(elig * Number(code.value) / 100) : Math.min(Number(code.value), elig);
      const shareI = ap === 'packages' ? 0 : ap === 'items' ? 1 : items / elig;
      dI = Math.round(d * shareI); dP = d - dI;
    }
  }
  const fee = (items > 0 || (pkgs > 0 && !C.packageDeliveryIncluded)) ? C.deliveryFee : 0;
  const total = items + pkgs - dI - dP + fee;
  const advance = Math.round((pkgs - dP) * C.packageAdvance + (items - dI + fee) * (C.itemAdvance || 0));
  return { items, pkgs, discount: dI + dP, fee, total, advance, rest: total - advance, unpriced };
}

/* ---------- page ---------- */
const words = k => t(k).split('|').map((w, i) => `<span class="w"><span style="--i:${i}"${w[0] === '*' ? ' class="hl"' : ''}>${esc(w.replace(/^\*/, ''))}</span></span>`).join('');

function renderStatic() {
  document.documentElement.lang = lang;
  $('#langBtn').textContent = lang === 'bn' ? 'EN' : 'বাংলা';
  $('#langBtn').setAttribute('aria-label', lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন');
  $('#brandName').textContent = C.name;
  const b = $('#banner'); b.hidden = !C.preview; b.textContent = t('preview');
  $('#navPackages').textContent = t('navPackages');
  $('#navMenu').textContent = t('navMenu');
  $('#kicker').textContent = t('kicker');
  $('#heroTitle').innerHTML = words('heroWords');
  $('#heroTitle').setAttribute('aria-label', t('heroWords').replace(/\*/g, '').split('|').join(' '));
  $('#heroSub').textContent = t('heroSub');
  $('#ctaPackages').textContent = t('ctaPackages');
  $('#ctaMenu').textContent = t('ctaMenu');
  $('#ringText').textContent = t('ring');
  $('#ringText').setAttribute('textLength', '486'); $('#ringText').setAttribute('lengthAdjust', 'spacing');
  $('#ticket').innerHTML = `<div class="ticket-in">${C.meals.map(m => `<div class="tk"><small>${esc(t(m.id))}</small><b>${esc(mealWindow(m))}</b></div>`).join('')}
    <div class="tk"><small>${esc(t('deliveryFee'))}</small><b>${esc(tk(C.deliveryFee))}</b></div></div>`;
  const names = DATA.packages.map(p => L(p, 'name'));
  const run = names.map(n => `<span>${esc(n)}</span><i>✺</i>`).join('');
  $('#marquee').innerHTML = run + run;
  $('#pkgTitle').textContent = t('pkgTitle');
  $('#pkgLead').textContent = t('pkgLead');
  $('#menuTitle').textContent = t('menuTitle');
  $('#menuLead').textContent = t('menuLead');
  const links = [`<a class="btn" href="tel:${esc(C.phone)}">${esc(t('callUs'))}: ${esc(phoneShow(C.phone))}</a>`,
    `<a class="btn" href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>`];
  if (C.messengerUrl) links.push(`<a class="btn" href="${esc(C.messengerUrl)}" target="_blank" rel="noopener">${esc(t('messageUs'))}</a>`);
  if (C.facebookUrl) links.push(`<a class="btn" href="${esc(C.facebookUrl)}" target="_blank" rel="noopener">${esc(t('facebook'))}</a>`);
  const big = t('footBig').split('|').map(w => w[0] === '*' ? `<span>${esc(w.slice(1))}</span>` : esc(w)).join('<br>');
  $('#foot').innerHTML = `<p class="foot-big reveal">${big}</p><div class="links">${links.join('')}</div>
    <small>${esc(C.name)} · ${esc(C.areas.map(a => a[lang] || a.en).join(', '))} · ${esc(t('footNote'))}</small>`;
}

function pic(p, icon) {
  return p.photo ? `<img src="${esc(p.photo)}" alt="" loading="lazy">` : `<span aria-hidden="true">${icon}</span>`;
}

const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function renderPackages() {
  $('#pkgList').innerHTML = DATA.packages.map((p, i) => `
    <article class="pkg reveal" style="--d:${Math.min(i % 4, 3) * 0.07}s">
      <div class="pkg-top"><span class="pkg-no">${String(i + 1).padStart(2, '0')}</span>
        <span class="pkg-days">${p.days ? `<b>${esc(num(p.days))}</b><small>${esc(t('days', { n: '' }).trim())}</small>` : '<span class="star" aria-hidden="true">✺</span>'}</span></div>
      <h3>${esc(L(p, 'name'))}</h3>
      ${L(p, 'desc') ? `<p>${esc(L(p, 'desc'))}</p>` : ''}
      <div class="pkg-meta">${L(p, 'meals') ? `<span>${esc(L(p, 'meals'))}</span>` : ''}${p.kcal ? `<span>${esc(t('kcal', { n: num(p.kcal) }))}</span>` : ''}</div>
      <div class="pkg-foot">
        ${hasPrice(p) ? `<span class="price">${esc(tk(p.price))}</span>` : `<span class="price soft">${esc(p.custom ? t('priceCall') : t('priceSoon'))}</span>`}
        <button class="go" type="button" data-act="pkg" data-id="${esc(p.id)}" aria-label="${esc(t('choose'))}: ${esc(L(p, 'name'))}"><span>${esc(t('choose'))}</span>${arrow}</button>
      </div></article>`).join('');
  observe();
}

function stepper(id, q) {
  return q ? `<span class="step"><button type="button" data-act="dec" data-id="${esc(id)}" aria-label="−">−</button><span>${esc(num(q))}</span><button type="button" data-act="inc" data-id="${esc(id)}" aria-label="+">+</button></span>`
    : `<button class="add" type="button" data-act="inc" data-id="${esc(id)}" aria-label="${esc(t('add'))}">+</button>`;
}

function renderMenu() {
  const cats = DATA.categories.filter(c => DATA.items.some(i => i.category === c.id));
  const extra = [...new Set(DATA.items.map(i => i.category))].filter(id => !cats.some(c => c.id === id)).map(id => ({ id, name_en: id }));
  const all = [...cats, ...extra];
  $('#chips').innerHTML = [{ id: 'all', name_en: t('all'), name_bn: t('all') }, ...all]
    .map(c => `<button class="chip" type="button" data-act="cat" data-id="${esc(c.id)}" aria-pressed="${cat === c.id}">${esc(L(c, 'name'))}</button>`).join('');
  $('#menuList').innerHTML = all.filter(c => cat === 'all' || cat === c.id).map(c => {
    const list = DATA.items.filter(i => i.category === c.id);
    return `<div class="cat reveal"><div class="cat-h"><h3>${esc(L(c, 'name'))}</h3><span>${esc(num(list.length))}</span></div><div class="rows">
    ${list.map(i => `
      <div class="mrow">
        ${i.photo ? `<div class="thumb"><img src="${esc(i.photo)}" alt="" loading="lazy"></div>` : ''}
        <div class="mname"><span>${esc(L(i, 'name'))}</span><span class="dots"></span><span class="mp">${hasPrice(i) ? esc(tk(i.price)) : ''}</span></div>
        <div class="msub">${esc(L(i, 'desc'))}${i.kcal ? `<span class="kc">${esc(t('kcal', { n: num(i.kcal) }))}</span>` : ''}${hasPrice(i) ? '' : ` · ${esc(t('priceSoon'))}`}</div>
        <div class="qty" id="q-${esc(i.id)}">${hasPrice(i) ? stepper(i.id, qtyOf(i.id)) : ''}</div>
      </div>`).join('')}
    </div></div>`;
  }).join('');
  observe();
}

function renderCartBar(bump) {
  const n = cart.reduce((a, l) => a + l.qty, 0);
  const bar = $('#cartbar');
  if (!n) { bar.hidden = true; return; }
  const wasHidden = bar.hidden;
  bar.hidden = false;
  const label = esc(t('viewOrder')), amt = esc(tk(totals().total));
  if (wasHidden || !bar.firstElementChild) bar.innerHTML = `<div class="cb"><button type="button" class="cb-main" data-act="cart"><span class="n"></span><span class="lbl"></span><span class="amt"></span></button><button type="button" class="cb-x" data-act="clear" aria-label="${esc(t('clearOrder'))}" title="${esc(t('clearOrder'))}">×</button></div>`;
  bar.querySelector('.n').textContent = num(n);
  bar.querySelector('.lbl').innerHTML = label;
  bar.querySelector('.amt').innerHTML = amt;
  if (bump && !wasHidden) { bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump'); }
}

function fly(from) {
  const bar = document.querySelector('#cartbar .n');
  if (!from || !bar || matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body.animate) return;
  const a = from.getBoundingClientRect(), b = bar.getBoundingClientRect();
  const dot = document.createElement('div'); dot.className = 'fly';
  dot.style.left = (a.left + a.width / 2 - 9) + 'px'; dot.style.top = (a.top + a.height / 2 - 9) + 'px';
  document.body.appendChild(dot);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  dot.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 80}px) scale(1.2)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) scale(.4)`, opacity: 0.6 }],
    { duration: 650, easing: 'cubic-bezier(.5,0,.6,1)' }).onfinish = () => dot.remove();
}

function refreshQty(id) {
  const s = document.getElementById('q-' + id);
  if (s) s.innerHTML = stepper(id, qtyOf(id));
}

function toast(msg, action) {
  const el = $('#toast');
  el.classList.toggle('act', !!action);
  if (action) {
    el.innerHTML = `<span>${esc(msg)}</span><button type="button">${esc(action.label)}</button>`;
    el.querySelector('button').onclick = () => { action.fn(); el.classList.remove('on', 'act'); };
  } else el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on', 'act'), action ? 5000 : 1800);
}

function clearOrder() {
  const saved = cart.slice(), savedCode = code;
  cart = []; code = null; codeMsg = ''; save();
  renderCartBar(); DATA.items.forEach(i => refreshQty(i.id));
  toast(t('cleared'), { label: t('undo'), fn: () => { cart = saved; code = savedCode; save(); renderCartBar(); DATA.items.forEach(i => refreshQty(i.id)); } });
}

function changeQty(id, d, el) {
  let l = cart.find(x => x.kind === 'item' && x.id === id);
  if (!l && d > 0) { l = { kind: 'item', id, qty: 0, key: id }; cart.push(l); }
  if (!l) return;
  l.qty += d;
  if (l.qty <= 0) cart = cart.filter(x => x !== l);
  save(); refreshQty(id); renderCartBar(true);
  if (d > 0 && l.qty === 1 && !document.querySelector('#cartDlg[open]')) toast(t('added'));
}

/* ---------- package card deck ---------- */
let deckIdx = 0;
const pkgColor = i => 'c' + (i % 4);

function deckCard(p, i) {
  const n = DATA.packages.length;
  const start = days(1, C.packageStartDays);
  return `<article class="pcard ${pkgColor(i)}" id="pcard">
    <div class="pc-top">
      <span class="pc-no">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span>
      <span class="pc-sticker">${p.days ? `<b>${esc(num(p.days))}</b><small>${esc(t('days', { n: '' }).trim())}</small>` : '<b class="star">✺</b>'}</span>
    </div>
    <h2 class="pc-name" id="pkgDlgTitle">${esc(L(p, 'name'))}</h2>
    ${L(p, 'desc') ? `<p class="pc-desc">${esc(L(p, 'desc'))}</p>` : ''}
    <div class="pc-chips">${L(p, 'meals') ? `<span>${esc(L(p, 'meals'))}</span>` : ''}${p.kcal ? `<span>${esc(t('kcal', { n: num(p.kcal) }))}</span>` : ''}</div>
    <div class="pc-price">${hasPrice(p) ? esc(tk(p.price)) : `<span class="soft">${esc(p.custom ? t('priceCall') : t('priceSoon'))}</span>`}</div>
    ${hasPrice(p) ? `<p class="pc-note">${esc(t('payHalfShort', { a: tk(Math.round(p.price * C.packageAdvance)) }))}</p>` : ''}
    <form class="pc-form" id="pkgForm">
      <label class="f">${esc(t('startDate'))}
        <select name="start" required>${start.map(d => `<option value="${ymd(d)}">${esc(dayName(d))}</option>`).join('')}</select></label>
      ${p.custom ? `
      <label class="f">${esc(t('goal'))}
        <select name="goal"><option value="Lose weight">${esc(t('goalLose'))}</option><option value="Build muscle">${esc(t('goalMuscle'))}</option><option value="Stay healthy">${esc(t('goalHealthy'))}</option></select></label>
      <label class="f">${esc(t('kcalDay'))}<small>${esc(t('kcalHint'))}</small>
        <input type="number" name="kcal" inputmode="numeric" min="800" max="5000" step="50" placeholder="1800"></label>
      <label class="f">${esc(t('allergy'))}<small>${esc(t('allergyHint'))}</small>
        <input type="text" name="allergy" autocomplete="off"></label>` : ''}
      <button class="btn full pc-add" type="submit">${esc(t('addToOrder'))}</button>
    </form>
  </article>`;
}

function renderDeck(enter) {
  const dlg = $('#pkgDlg'), n = DATA.packages.length, p = DATA.packages[deckIdx];
  dlg.innerHTML = `<div class="deck">
    <div class="deck-top"><span class="deck-hint">${esc(t('swipe'))}</span>
      <button class="x" type="button" data-act="close" aria-label="${esc(t('close'))}">×</button></div>
    <div class="stack">
      <div class="deck-back g2 ${pkgColor(deckIdx + 2)}" aria-hidden="true"></div>
      <div class="deck-back g1 ${pkgColor(deckIdx + 1)}" aria-hidden="true"></div>
      ${deckCard(p, deckIdx)}
    </div>
    <div class="deck-nav">
      <button type="button" class="nav-btn" data-deck="-1" aria-label="${esc(t('prevPkg'))}">‹</button>
      <span class="dots" aria-hidden="true">${DATA.packages.map((_, i) => `<i class="${i === deckIdx ? 'on' : ''}"></i>`).join('')}</span>
      <button type="button" class="nav-btn" data-deck="1" aria-label="${esc(t('nextPkg'))}">›</button>
    </div></div>`;
  const card = $('#pcard');
  card.querySelector('#pkgForm').addEventListener('submit', e => addPkg(e, p));
  dlg.querySelectorAll('[data-deck]').forEach(b => b.addEventListener('click', () => go(+b.dataset.deck)));
  drag(card);
  if (!reduce && card.animate) {
    const from = enter === 'next' ? 'translateX(70%) rotate(10deg)' : enter === 'prev' ? 'translateX(-70%) rotate(-10deg)' : 'translateY(40px) scale(.9)';
    card.animate([{ transform: from, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
}

function addPkg(e, p) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const line = { kind: 'package', id: p.id, qty: 1, start: fd.get('start'), key: p.id + '-' + Date.now() };
  if (p.custom) line.custom = { goal: fd.get('goal'), kcal: fd.get('kcal'), allergy: String(fd.get('allergy') || '').trim() };
  cart.push(line); save();
  const card = $('#pcard'), dlg = $('#pkgDlg');
  const done = () => { dlg.close(); renderCartBar(true); toast(t('added')); };
  if (!reduce && card.animate) card.animate([{ transform: 'none' }, { transform: 'translateY(-30px) scale(1.03)', offset: 0.3 }, { transform: 'translateY(120%) scale(.6)', opacity: 0 }], { duration: 450, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' }).onfinish = done;
  else done();
}

let flying = false;
function go(d, fromX = 0) {
  if (flying) return;
  const n = DATA.packages.length, card = $('#pcard');
  const next = () => { flying = false; deckIdx = (deckIdx + d + n) % n; renderDeck(d > 0 ? 'next' : 'prev'); };
  if (reduce || !card || !card.animate) return next();
  flying = true;
  const out = d > 0 ? -1 : 1;
  card.animate([{ transform: `translateX(${fromX}px) rotate(${fromX / 18}deg)` }, { transform: `translateX(${out * 130}%) rotate(${out * 22}deg)`, opacity: 0 }],
    { duration: 300, easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }).onfinish = next;
}

function drag(card) {
  let sx = 0, sy = 0, dx = 0, mode = '', id = null, t0 = 0;
  card.addEventListener('pointerdown', e => {
    if (e.target.closest('input,select,textarea,button,label') || e.button > 0) return;
    sx = e.clientX; sy = e.clientY; dx = 0; mode = 'wait'; id = e.pointerId; t0 = Date.now();
  });
  card.addEventListener('pointermove', e => {
    if (e.pointerId !== id || !mode) return;
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (mode === 'wait') {
      if (Math.abs(mx) > 8 && Math.abs(mx) > Math.abs(my)) { mode = 'drag'; card.setPointerCapture(id); card.classList.add('dragging'); }
      else if (Math.abs(my) > 8) { mode = ''; return; }
      else return;
    }
    dx = mx;
    card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
  });
  const end = e => {
    if (e.pointerId !== id) return;
    const was = mode; mode = ''; id = null;
    if (was !== 'drag') return;
    card.classList.remove('dragging');
    const fast = Math.abs(dx) / Math.max(1, Date.now() - t0) > 0.5;
    if (Math.abs(dx) > 90 || (fast && Math.abs(dx) > 30)) { go(dx < 0 ? 1 : -1, dx); return; }
    card.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)'; card.style.transform = '';
    setTimeout(() => { card.style.transition = ''; }, 360);
  };
  card.addEventListener('pointerup', end);
  card.addEventListener('pointercancel', end);
}

function openPkg(id) {
  deckIdx = Math.max(0, DATA.packages.findIndex(p => p.id === id));
  $('#pkgDlg').className = 'deck-dlg';
  renderDeck('in');
  $('#pkgDlg').showModal();
}
$('#pkgDlg').addEventListener('keydown', e => {
  if (e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
});

/* ---------- cart and checkout ---------- */
const ICONS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h12v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.2"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M9 12h6M9 16h6"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c1-2 3-2 4 0M13 6c1-2 3-2 4 0"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
let codeOpen = false, enterAnim = false;
const doneSeen = {};

function lineHtml(l) {
  const p = find(l); if (!p) return '';
  const name = esc(L(p, 'name'));
  const price = hasPrice(p) ? `<b class="lp">${esc(tk(p.price * l.qty))}</b>` : `<span class="lp soft">${esc(t('priceCall'))}</span>`;
  const trash = `<button class="trash" type="button" data-act="remove" data-key="${esc(l.key)}" aria-label="${esc(t('remove'))}: ${name}">${ic('trash')}</button>`;
  if (l.kind === 'package') {
    const pi = DATA.packages.indexOf(p);
    const meta = [`<span>${ic('calendar')}${esc(t('starts', { d: dayName(fromYmd(l.start)) }))}</span>`];
    if (L(p, 'meals')) meta.push(`<span>${ic('bowl')}${esc(L(p, 'meals'))}</span>`);
    if (l.custom) meta.push(`<span>${ic('note')}${esc([l.custom.goal && t({ 'Lose weight': 'goalLose', 'Build muscle': 'goalMuscle', 'Stay healthy': 'goalHealthy' }[l.custom.goal]), l.custom.kcal && t('kcal', { n: num(l.custom.kcal) }), l.custom.allergy].filter(Boolean).join(' · '))}</span>`);
    return `<div class="line pk ${pkgColor(pi)}">
      <span class="seal">${p.days ? `<b>${esc(num(p.days))}</b><small>${esc(t('days', { n: '' }).trim())}</small>` : '<b>✺</b>'}</span>
      <div class="lmain"><b class="lname">${name}</b><div class="lmeta">${meta.join('')}</div></div>
      <div class="lside">${price}${trash}</div></div>`;
  }
  const qty = `<span class="step sm"><button type="button" data-act="dec" data-id="${esc(l.id)}" aria-label="−">−</button><span>${esc(num(l.qty))}</span><button type="button" data-act="inc" data-id="${esc(l.id)}" aria-label="+">+</button></span>`;
  return `<div class="line fd">
    <span class="tile food">${p.photo ? `<img src="${esc(p.photo)}" alt="">` : ic('bowl')}</span>
    <div class="lmain"><b class="lname">${name}</b>${hasPrice(p) && l.qty > 1 ? `<small>${esc(tk(p.price))} × ${esc(num(l.qty))}</small>` : ''}<div class="lqty">${qty}</div></div>
    <div class="lside">${price}${trash}</div></div>`;
}

const err = n => errors[n] ? `<div class="err">${esc(errors[n])}</div>` : '';
const bad = n => errors[n] ? ' bad' : '';
function inp(name, label, icon, input, hint) {
  return `<label class="f">${esc(label)}${hint ? `<small>${esc(hint)}</small>` : ''}<span class="inp${bad(name)}">${ic(icon)}${input}</span>${err(name)}</label>`;
}
const pick = (k, v, label, extra = '') => `<button type="button" class="pick${F[k] === v ? ' on' : ''}" data-act="set" data-k="${k}" data-v="${esc(v)}" aria-pressed="${F[k] === v}"${extra}>${label}</button>`;

function stepHead(n, icon, title, done, sub = '') {
  const pop = done && !doneSeen[n] ? ' pop' : '';
  doneSeen[n] = done;
  return `<div class="step-h"><span class="step-ic${done ? ' is-done' + pop : ''}">${done ? ic('check') : ic(icon)}</span><div><h3>${esc(title)}</h3>${sub ? `<small>${esc(sub)}</small>` : ''}</div></div>`;
}

function renderCart() {
  const dlg = $('#cartDlg');
  const n = cart.reduce((a, l) => a + l.qty, 0);
  const head = `<div class="dlg-head"><div><h2 id="cartDlgTitle">${esc(lastOrder ? t('thanks') : t('yourOrder'))}</h2>${!lastOrder && n ? `<small class="hsub">${esc(n === 1 ? t('oneItem') : t('nItems', { n: num(n) }))}</small>` : ''}</div><button class="x" type="button" data-act="close" aria-label="${esc(t('close'))}">×</button></div>`;
  if (lastOrder) { dlg.innerHTML = head + doneHtml(); return; }
  if (!cart.length) {
    dlg.innerHTML = head + `<div class="dlg-body empty-state">${ic('bowl', 'big')}<p>${esc(t('empty'))}</p><button class="btn" type="button" data-act="close">${esc(t('browse'))}</button></div>`;
    return;
  }
  const S = totals(), items = hasItems(), pkgs = hasPkgs();
  const phoneOk = /^01[3-9]\d{8}$/.test(String(F.phone || '').replace(/[\s-]/g, '').replace(/^\+?88/, ''));
  const detailsDone = !!(String(F.name || '').trim() && phoneOk && F.area && String(F.address || '').trim());
  let stepNo = 1;

  let when = '';
  if (items) {
    const ds = orderDays();
    if (!ds.some(d => ymd(d) === F.day)) F.day = ds[0] ? ymd(ds[0]) : '';
    const sl = F.day ? slots(F.day) : [];
    if (!sl.some(s => s.key === F.slot)) F.slot = sl[0] ? sl[0].key : '';
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dayChip = d => {
      const diff = Math.round((d - today) / 864e5);
      const top = diff === 0 ? t('today') : diff === 1 ? t('tomorrow') : d.toLocaleDateString(loc(), { weekday: 'short' });
      return pick('day', ymd(d), `<small>${esc(top)}</small><b>${esc(d.toLocaleDateString(loc(), { day: 'numeric', month: 'short' }))}</b>`, ' data-day');
    };
    stepNo++;
    when = `<section class="card-step">${stepHead(2, 'clock', t('when'), !!F.slot)}
      <div class="days">${ds.map(dayChip).join('')}</div>
      ${sl.length ? C.meals.map(m => { const g = sl.filter(s => s.meal === m.id); return g.length ? `<div class="meal"><span class="meal-name">${esc(t(m.id))}</span><div class="times">${g.map(s => pick('slot', s.key, esc(timeName(s.at)))).join('')}</div></div>` : ''; }).join('') : `<div class="err">${esc(t('noSlots'))}</div>`}
      ${err('slot')}</section>`;
  }

  const w = C.wallet.name;
  const walletSteps = a => `<ol class="paysteps"><li>${esc(t('step1', { w }))}</li><li>${esc(t('step2', { n: C.wallet.number }))}</li><li>${esc(t('step3', { a: tk(a) }))}</li><li>${esc(t('step4'))}</li></ol>
    ${inp('txn', t('txn'), 'receipt', `<input type="text" name="txn" value="${esc(F.txn || '')}" autocomplete="off">`, t('txnHint'))}`;
  let pay = '';
  if (pkgs && S.advance > 0) {
    pay = `<div class="paybox"><b>${esc(t('payHalf', { w, a: tk(S.advance) }))}</b><div>${esc(t('payRest', { a: tk(S.rest) }))}</div></div>${walletSteps(S.advance)}`;
  } else {
    if (!['cod', 'wallet'].includes(F.pay)) F.pay = 'cod';
    pay = (pkgs ? `<div class="paybox">${esc(t('priceCall'))}</div>` : '') + (!items ? '' : `<div class="paypick">
      ${pick('pay', 'cod', `${ic('cash')}<span>${esc(t('cod'))}</span>`)}
      ${pick('pay', 'wallet', `${ic('wallet')}<span>${esc(w)}</span>`)}</div>
      ${F.pay === 'wallet' ? walletSteps(S.total) : ''}`);
  }
  const payNo = ++stepNo;

  dlg.innerHTML = head + `<div class="dlg-body${enterAnim ? ' enter' : ''}">
    <div class="lines">${cart.map(lineHtml).join('')}</div>

    <section class="card-step">${stepHead(1, 'pin', t('deliveryDetails'), detailsDone)}
      ${inp('name', t('name'), 'user', `<input type="text" name="name" value="${esc(F.name || '')}" autocomplete="name">`)}
      ${inp('phone', t('phone'), 'phone', `<input type="tel" name="phone" value="${esc(F.phone || '')}" autocomplete="tel" inputmode="tel" placeholder="01XXXXXXXXX">`, t('phoneHint'))}
      <div class="f">${esc(t('area'))}</div>
      <div class="areas${bad('area')}" id="areaPick">${C.areas.map(a => pick('area', a.en, esc(a[lang] || a.en))).join('')}</div>${err('area')}
      ${inp('address', t('address'), 'home', `<textarea name="address" rows="2" autocomplete="street-address">${esc(F.address || '')}</textarea>`, t('addressHint'))}
    </section>
    ${when}
    <section class="card-step">${stepHead(payNo, 'wallet', t('howPay'), true)}${pay}</section>

    <section class="card-step quiet">
      ${inp('notes', t('notes'), 'note', `<textarea name="notes" rows="2">${esc(F.notes || '')}</textarea>`, t('optional'))}
      ${code ? `<div class="codeok">${ic('tag')}<span><b>${esc(code.code)}</b> · ${esc(t('codeOk'))}</span><button class="linkbtn" type="button" data-act="uncode">${esc(t('codeRemove'))}</button></div>`
        : codeOpen || codeMsg ? `<label class="f">${esc(t('codeLabel'))}</label><div class="codebox"><span class="inp">${ic('tag')}<input type="text" name="code" value="${esc(F.code || '')}" autocomplete="off" aria-label="${esc(t('codeLabel'))}"></span><button class="btn" type="button" data-act="code">${esc(t('apply'))}</button></div>${codeMsg ? `<div class="err">${esc(codeMsg)}</div>` : ''}`
        : `<button class="linkbtn codeopen" type="button" data-act="codeopen">${ic('tag')} ${esc(t('haveCode'))}</button>`}
    </section>

    <div class="receipt">
      <div class="rc-h">${ic('receipt')}<b>${esc(t('bill'))}</b></div>
      ${S.items ? `<div><span>${esc(t('food'))}</span><span>${esc(tk(S.items))}</span></div>` : ''}
      ${S.pkgs ? `<div><span>${esc(t('packages'))}</span><span>${esc(tk(S.pkgs))}</span></div>` : ''}
      ${S.discount ? `<div class="minus"><span>${esc(t('discount'))} (${esc(code.code)})</span><span>−${esc(tk(S.discount))}</span></div>` : ''}
      <div><span>${esc(t('delivery'))}</span><span>${S.fee ? esc(tk(S.fee)) : esc(t('included'))}</span></div>
      <div class="tot"><span>${esc(t('total'))}</span><span>${esc(tk(S.total))}${S.unpriced ? ' +' : ''}</span></div>
    </div>
  </div>
  <div class="dlg-foot">
    ${Object.keys(errors).length ? `<p class="err">${esc(t('eFix'))}</p>` : ''}
    <button class="btn tomato full place" type="button" data-act="place"${placing ? ' disabled' : ''}><span>${esc(placing ? t('placing') : t('place'))}</span><span class="pl-amt">${esc(tk(S.total))}</span></button>
  </div>`;
  enterAnim = false;
}

function openCart() { enterAnim = true; codeOpen = false; renderCart(); const d = $('#cartDlg'); if (!d.open) d.showModal(); d.scrollTop = 0; }

function validate() {
  errors = {};
  if (!String(F.name || '').trim()) errors.name = t('eName');
  const ph = String(F.phone || '').replace(/[\s-]/g, '').replace(/^\+?88/, '');
  if (!/^01[3-9]\d{8}$/.test(ph)) errors.phone = t('ePhone');
  if (!F.area) errors.area = t('eArea');
  if (!String(F.address || '').trim()) errors.address = t('eAddress');
  if (hasItems() && !F.slot) errors.slot = t('eTime');
  return !Object.keys(errors).length;
}

function orderId() {
  const d = new Date(), r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return 'GH' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + r;
}

function buildOrder() {
  const S = totals();
  const slot = hasItems() && F.slot ? new Date(F.slot) : null;
  const meal = slot ? (slots(F.day).find(s => s.key === F.slot) || {}).meal : '';
  const lines = cart.map(l => {
    const p = find(l) || {};
    return { kind: l.kind, id: l.id, name: p.name_en || p.name || l.id, qty: l.qty, price: hasPrice(p) ? p.price : null, start: l.start || '', custom: l.custom || null };
  });
  return {
    id: orderId(), created: new Date().toISOString(), lang,
    name: String(F.name).trim(), phone: String(F.phone).trim(), area: F.area, address: String(F.address).trim(),
    deliver: slot ? `${dayName(slot, true)}, ${timeName(slot, true)} (${T.en[meal] || meal})` : '',
    lines, code: code ? code.code : '', discount: S.discount, fee: S.fee, total: S.total, unpriced: S.unpriced,
    payment: S.advance > 0 ? 'Advance by ' + C.wallet.name : (!hasItems() ? 'To confirm by phone' : F.pay === 'wallet' ? C.wallet.name : 'Cash on delivery'),
    advance: S.advance > 0 ? S.advance : (hasItems() && F.pay === 'wallet' ? S.total : 0),
    txn: String(F.txn || '').trim(), notes: String(F.notes || '').trim()
  };
}

function waText(o) {
  const out = [`New order ${o.id}`, `Name: ${o.name}`, `Phone: ${o.phone}`, `Area: ${o.area}`, `Address: ${o.address}`];
  if (o.deliver) out.push(`Deliver: ${o.deliver}`);
  out.push('', 'Order:');
  for (const l of o.lines) {
    out.push(`- ${l.qty} x ${l.name}${l.price != null ? ' = ' + tkEn(l.price * l.qty) : ' (price to confirm)'}`);
    if (l.start) out.push(`  Starts: ${dayName(fromYmd(l.start), true)}`);
    if (l.custom) out.push(`  Goal: ${l.custom.goal || '-'}, Calories: ${l.custom.kcal || '-'}, Cannot eat: ${l.custom.allergy || '-'}`);
  }
  out.push('');
  if (o.discount) out.push(`Discount (${o.code}): -${tkEn(o.discount)}`);
  out.push(`Delivery: ${o.fee ? tkEn(o.fee) : 'Included'}`, `Total: ${tkEn(o.total)}${o.unpriced ? ' + custom package' : ''}`, `Payment: ${o.payment}`);
  if (o.advance) out.push(`Pay now: ${tkEn(o.advance)}`);
  if (o.advance || o.txn) out.push(`Transaction ID: ${o.txn || 'not paid yet'}`);
  if (o.notes) out.push(`Note: ${o.notes}`);
  return out.join('\n');
}
const waLink = o => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(waText(o))}`;

function doneHtml() {
  const o = lastOrder;
  return `<div class="dlg-body done"><svg class="check" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="42"/><path d="M25 43l11 11 23-24"/></svg>
    <h2>${esc(t('orderNo', { id: o.id }))}</h2>
    <p>${esc(t('lastStep'))}</p>
    <a class="btn wa full" href="${esc(waLink(o))}" target="_blank" rel="noopener" style="min-height:56px;font-size:18px">${esc(t('sendWa'))}</a>
    <p style="margin-top:14px"><a href="tel:${esc(C.phone)}">${esc(t('orCall', { p: phoneShow(C.phone) }))}</a></p>
    <button class="btn ghost full" type="button" data-act="new">${esc(t('newOrder'))}</button></div>`;
}

async function place() {
  if (placing) return;
  if (!validate()) {
    renderCart();
    const b = $('#cartDlg .bad'); if (b) { b.scrollIntoView({ block: 'center', behavior: 'smooth' }); const f = b.querySelector('input,textarea'); if (f) f.focus({ preventScroll: true }); }
    return;
  }
  placing = true; renderCart();
  const o = buildOrder();
  if (C.orderEndpoint) {
    try {
      // text/plain keeps this a simple request, so Google Apps Script accepts it without a CORS preflight.
      await fetch(C.orderEndpoint, { method: 'POST', body: JSON.stringify(o) });
    } catch (e) { /* the WhatsApp message is the backup */ }
  }
  placing = false; lastOrder = o;
  cart = []; code = null; codeMsg = ''; F.txn = ''; F.notes = ''; F.code = '';
  save(); renderCartBar(); renderMenu(); renderCart();
  $('#cartDlg').scrollTop = 0;
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) { const card = e.target.closest('.pkg'); if (card) card.querySelector('[data-act=pkg]').click(); return; }
  const id = b.dataset.id, act = b.dataset.act;
  if (act === 'lang') { lang = lang === 'bn' ? 'en' : 'bn'; store.set('gh-lang', lang); $('#cartbar').innerHTML = ''; renderAll(); if ($('#cartDlg').open) renderCart(); }
  else if (act === 'inc' || act === 'dec') { const inDlg = !!b.closest('#cartDlg'); if (act === 'inc' && !inDlg) setTimeout(() => fly(document.querySelector('#q-' + CSS.escape(id) + ' .step') || b), 0); changeQty(id, act === 'inc' ? 1 : -1); if (inDlg) renderCart(); }
  else if (act === 'cat') { cat = id; renderMenu(); }
  else if (act === 'pkg') openPkg(id);
  else if (act === 'cart') openCart();
  else if (act === 'clear') clearOrder();
  else if (act === 'close') b.closest('dialog').close();
  else if (act === 'remove') { const l = cart.find(x => x.key === b.dataset.key); cart = cart.filter(x => x !== l); save(); renderCartBar(); if (l && l.kind === 'item') refreshQty(l.id); renderCart(); }
  else if (act === 'code') { const c = validCode(F.code || ''); code = c; codeMsg = c ? t('codeOk') : t('codeBad'); renderCart(); }
  else if (act === 'set') { const k = b.dataset.k; F[k] = b.dataset.v; delete errors[k]; save(); renderCart(); }
  else if (act === 'codeopen') { codeOpen = true; renderCart(); const ci = $('#cartDlg input[name=code]'); if (ci) ci.focus(); }
  else if (act === 'uncode') { code = null; codeMsg = ''; F.code = ''; save(); renderCart(); }
  else if (act === 'place') place();
  else if (act === 'new') { lastOrder = null; errors = {}; $('#cartDlg').close(); }
});

$('#cartDlg').addEventListener('input', e => {
  const n = e.target.name; if (!n || !(n in { name: 1, phone: 1, area: 1, address: 1, day: 1, slot: 1, notes: 1, code: 1, txn: 1, pay: 1 })) return;
  F[n] = e.target.value;
  if (errors[n]) { delete errors[n]; const w = e.target.closest('.inp'); if (w) w.classList.remove('bad'); const er = e.target.closest('label') && e.target.closest('label').querySelector('.err'); if (er) er.remove(); }
  save();
  if (e.target.hasAttribute('data-rerender')) renderCart();
});
$('#cartDlg').addEventListener('close', () => { if (lastOrder) lastOrder = null; errors = {}; });
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

/* ---------- Google Sheet (optional) ---------- */
function parseCSV(s) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && s[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  const [h = [], ...rest] = rows, keys = h.map(x => x.trim().toLowerCase());
  return rest.filter(r => r.some(x => x.trim())).map(r => Object.fromEntries(keys.map((k, i) => [k, (r[i] || '').trim()])));
}
const yes = v => /^(yes|y|true|1|হ্যাঁ)$/i.test(String(v || '').trim());
const numOrNull = v => { const n = Number(String(v || '').replace(/[^\d.]/g, '')); return n > 0 ? n : null; };

async function loadSheet() {
  let changed = false;
  if (C.menuCsvUrl) {
    try {
      const rows = parseCSV(await (await fetch(C.menuCsvUrl, { cache: 'no-store' })).text()).filter(r => !r.available || yes(r.available));
      const base = r => ({ ...r, price: numOrNull(r.price), kcal: numOrNull(r.calories) });
      const items = rows.filter(r => r.kind === 'item').map(base);
      const pkgs = rows.filter(r => r.kind === 'package').map(r => ({ ...base(r), days: numOrNull(r.days), custom: yes(r.custom) }));
      if (items.length || pkgs.length) { DATA.items = items; DATA.packages = pkgs; changed = true; }
    } catch (e) {}
  }
  if (C.codesCsvUrl) {
    try {
      DATA.codes = parseCSV(await (await fetch(C.codesCsvUrl, { cache: 'no-store' })).text())
        .filter(r => r.code && (!r.active || yes(r.active)))
        .map(r => ({ code: r.code, type: /fixed|taka|tk/i.test(r.type) ? 'fixed' : 'percent', value: numOrNull(r.value) || 0, applies: (r.applies || 'all').toLowerCase(), expires: r.expires || '' }));
    } catch (e) {}
  }
  if (changed) {
    cart = cart.filter(l => find(l)); save();
    renderPackages(); renderMenu(); renderCartBar();
  }
}

/* ---------- motion ---------- */
const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
function observe() { document.querySelectorAll('.reveal:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in')); }

function splash() {
  let seen = false; try { seen = sessionStorage.getItem('gh-splash'); sessionStorage.setItem('gh-splash', '1'); } catch (e) {}
  const root = document.documentElement;
  if (reduce) return;
  root.classList.add('intro');
  if (seen) { root.style.setProperty('--start', '0s'); return; }
  root.style.setProperty('--start', '1.45s');
  const el = document.createElement('div'); el.className = 'splash'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="splash-in"><span class="mark">GH</span><span class="word">${[...C.name].map((ch, i) => `<span style="--i:${i}"${i > 2 ? ' class="g"' : ''}>${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('')}</span></div>`;
  document.body.appendChild(el);
  el.addEventListener('animationend', e => { if (e.target === el) el.remove(); });
  setTimeout(() => el.remove(), 2600);
}

const navObs = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' }) : null;
if (navObs) ['top', 'packages', 'menu'].forEach(id => navObs.observe(document.getElementById(id)));
addEventListener('scroll', () => $('.top').classList.toggle('shadow', scrollY > 10), { passive: true });

function renderAll() { renderStatic(); renderPackages(); renderMenu(); renderCartBar(); }
document.documentElement.classList.add('js');
cart = cart.filter(l => find(l));
splash();
renderAll();
loadSheet();
})();
