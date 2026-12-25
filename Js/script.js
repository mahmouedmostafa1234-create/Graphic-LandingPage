// اكتب رقم الواتساب هنا بكود الدولة ومن غير + (مثال مصر: 2010XXXXXXXX)
const WHATSAPP_NUMBER = '201092225959';

const form = document.getElementById('bookingForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  // تحويل الأرقام العربية لإنجليزية
  const phone = form.elements.phone.value
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[\s-]/g, '');

  if (!name) {
    message.textContent = 'اكتب اسمك الأول.';
    return;
  }
  if (!/^01[0125]\d{8}$/.test(phone)) {
    message.textContent = 'اكتب رقم موبايل صحيح من 11 رقم.';
    return;
  }
  if (!WHATSAPP_NUMBER) {
    message.textContent = 'رقم الواتساب لسه متضافش في ملف script.js';
    return;
  }

  const text = `السلام عليكم، عاوز أحجز كورس الجرافيك.\nالاسم: ${name}\nالموبايل: ${phone}`;
  message.textContent = 'هيتفتح واتساب، دوس إرسال عشان الحجز يوصل.';
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

// تكبير أعمال الطلبة
const viewer = document.getElementById('viewer');
const viewerImage = document.getElementById('viewerImage');

document.querySelectorAll('.gallery button').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;
    viewer.showModal();
  });
});

document.getElementById('closeViewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

// ناف بار وتأثيرات السكرول
document.documentElement.classList.add('js');

const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const progress = document.getElementById('progress');
const toTop = document.getElementById('toTop');
const sections = document.querySelectorAll('header[id], section[id]');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') setMenu(false);
});

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  navbar.classList.toggle('scrolled', y > 40);
  toTop.classList.toggle('show', y > 500);
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

  let current = 'home';
  sections.forEach((s) => { if (s.getBoundingClientRect().top < 140) current = s.id; });
  navLinks.querySelectorAll('a:not(.nav-cta)').forEach((a) => {
    a.classList.toggle('active', a.hash === `#${current}`);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// عداد الأرقام
function countUp(el) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const target = Number(el.dataset.count);
  const start = performance.now();
  (function step(now) {
    const t = Math.min(Math.max((now - start) / 1500, 0), 1);
    el.textContent = `+${Math.round(target * t)}`;
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    entry.target.querySelectorAll('[data-count]').forEach(countUp);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// شاشة التحميل: تفضل 1.8 ثانية على الأقل وبعدين تطلع لفوق
const loader = document.getElementById('loader');
let loaderDone = false;

function hideLoader() {
  if (loaderDone) return;
  loaderDone = true;
  loader.classList.add('done');
  document.body.classList.add('loaded');
}

const minimumWait = new Promise((resolve) => setTimeout(resolve, 1800));
const pageLoad = new Promise((resolve) => window.addEventListener('load', resolve));
Promise.all([minimumWait, pageLoad]).then(hideLoader);
setTimeout(hideLoader, 5000); // لو النت بطيء