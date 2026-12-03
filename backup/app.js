const defaultProfile = {
  name: 'Мария Орлова',
  role: 'Преподаватель испанского языка',
  location: 'Екатеринбург · онлайн',
  intro: 'Испанский — это язык живого общения, путешествий и новых возможностей. На занятиях мы много говорим, слушаем настоящую речь и шаг за шагом собираем уверенность.',
  bio: 'Я преподаю испанский взрослым и подросткам, готовлю к международным экзаменам и помогаю тем, кто начинает с нуля. Подбираю программу под ваши цели, темп и интересы. После первого занятия у вас будет понятный маршрут и ощущение, что язык уже становится своим.'
};
const defaultReviews = [
  { id: 1, name: 'Анна', rating: 5, date: '2026-05-18', service: 'Разговорный испанский', text: 'Мария умеет создать атмосферу, в которой не страшно ошибаться. Уже через месяц я начала говорить гораздо свободнее и с удовольствием делаю домашние задания.', reply: 'Спасибо, Анна! Очень рада вашим успехам.' },
  { id: 2, name: 'Илья', rating: 5, date: '2026-04-02', service: 'Испанский с нуля', text: 'Понятно, спокойно и очень системно. Нравится, что на каждом уроке есть практика живой речи, а не только упражнения из учебника.' },
  { id: 3, name: 'Елена', rating: 4, date: '2026-02-14', service: 'Подготовка к DELE', text: 'За три месяца подготовились к экзамену и закрыли пробелы в грамматике. Мария внимательно разбирает ошибки и всегда дает понятные рекомендации.' }
];
const services = [
  ['Разговорный испанский', 'Для путешествий и жизни', '1 800 ₽ / 60 мин'],
  ['Испанский с нуля', 'Мягкий старт и база', '1 800 ₽ / 60 мин'],
  ['Подготовка к DELE', 'Экзамены A1–C1', '2 100 ₽ / 60 мин'],
  ['Разбор собеседования', 'Подготовка под задачу', '2 000 ₽ / 60 мин']
];
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let profile = JSON.parse(localStorage.getItem('maria-profile') || 'null') || defaultProfile;
let reviews = JSON.parse(localStorage.getItem('maria-reviews') || 'null') || defaultReviews;
let activeFilter = 'all';

function saveProfile() { localStorage.setItem('maria-profile', JSON.stringify(profile)); }
function saveReviews() { localStorage.setItem('maria-reviews', JSON.stringify(reviews)); }
function formatDate(date) { return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T12:00:00`)); }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('is-visible'); setTimeout(() => toast.classList.remove('is-visible'), 2300); }
function openModal(id) { const modal = $(`#${id}`); modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
function closeModal(id) { const modal = $(`#${id}`); modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
function renderProfile() { $('#profile-name').textContent = profile.name; $('#profile-role').textContent = profile.role; $('#profile-location').textContent = profile.location; $('#profile-intro').textContent = profile.intro; $('#profile-bio').textContent = profile.bio; $('#profileAvatar').textContent = profile.name.split(' ').map((word) => word[0]).join('').slice(0, 2); $('#editName').value = profile.name; $('#editRole').value = profile.role; $('#editLocation').value = profile.location; $('#editIntro').value = profile.intro; $('#editBio').value = profile.bio; }
function renderServices() { $('#services-list').innerHTML = services.map(([name, note, price]) => `<div class="service-row"><div><h3>${name}</h3><p>${note}</p></div><div class="service-price">${price}</div></div>`).join(''); }
function renderReviews() {
  const filtered = reviews.filter((review) => activeFilter === 'all' || review.rating === Number(activeFilter));
  const sort = $('#sortReviews').value;
  filtered.sort((a, b) => sort === 'oldest' ? a.date.localeCompare(b.date) : sort === 'highest' ? b.rating - a.rating : b.date.localeCompare(a.date));
  $('#reviews-list').innerHTML = filtered.length ? filtered.map((review) => `<article class="review-card"><div class="review-side"><div class="review-stars">${'★'.repeat(review.rating)}<span style="color:#d8dce1">${'★'.repeat(5 - review.rating)}</span></div><div class="review-date">${formatDate(review.date)}</div></div><div class="review-body"><h3>${escapeHtml(review.name)}</h3><div class="review-service">${escapeHtml(review.service)}</div><p>${escapeHtml(review.text)}</p>${review.reply ? `<div class="review-reply"><strong>Ответ Марии</strong>${escapeHtml(review.reply)}</div>` : ''}</div></article>`).join('') : '<p class="muted-note">Пока нет отзывов с такой оценкой.</p>';
  const average = reviews.length ? reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length : 0;
  const averageText = average.toFixed(1).replace('.', ','); $('#review-average').textContent = averageText; $('#profile-rating').textContent = averageText; $('#review-count').textContent = reviews.length + 21; $('#review-total-label').textContent = reviews.length + 21;
}
function escapeHtml(value) { return value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[char])); }

renderProfile(); renderServices(); renderReviews(); $('#footer-year').textContent = new Date().getFullYear();
$('#openAdmin').addEventListener('click', () => { $('#adminLoginView').classList.remove('hidden'); $('#adminForm').classList.add('hidden'); $('#adminPin').value = ''; $('#pinError').textContent = ''; openModal('adminModal'); setTimeout(() => $('#adminPin').focus(), 150); });
$('#unlockAdmin').addEventListener('click', () => { if ($('#adminPin').value === '7342') { $('#adminLoginView').classList.add('hidden'); $('#adminForm').classList.remove('hidden'); renderProfile(); } else { $('#pinError').textContent = 'Неверный PIN-код'; } });
$('#adminPin').addEventListener('keydown', (event) => { if (event.key === 'Enter') $('#unlockAdmin').click(); });
$('#adminForm').addEventListener('submit', (event) => { event.preventDefault(); profile = { name: $('#editName').value.trim(), role: $('#editRole').value.trim(), location: $('#editLocation').value.trim(), intro: $('#editIntro').value.trim(), bio: $('#editBio').value.trim() }; saveProfile(); renderProfile(); closeModal('adminModal'); showToast('Профиль обновлён'); });
$('#copyLink').addEventListener('click', async () => { try { await navigator.clipboard.writeText(window.location.href); showToast('Ссылка скопирована'); } catch { showToast('Скопируйте адрес из строки браузера'); } });
$$('[data-close]').forEach((button) => button.addEventListener('click', () => closeModal(button.dataset.close)));
$$('.modal-backdrop').forEach((backdrop) => backdrop.addEventListener('click', (event) => { if (event.target === backdrop) closeModal(backdrop.id); }));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') $$('.modal-backdrop.is-open').forEach((modal) => closeModal(modal.id)); });
$$('.filter-pill').forEach((button) => button.addEventListener('click', () => { $$('.filter-pill').forEach((item) => item.classList.remove('is-active')); button.classList.add('is-active'); activeFilter = button.dataset.filter; renderReviews(); }));
$('#sortReviews').addEventListener('change', renderReviews);
$('#openReview').addEventListener('click', () => openModal('reviewModal'));
let selectedRating = 5;
$$('#starPicker button').forEach((button) => button.addEventListener('click', () => { selectedRating = Number(button.dataset.rating); $$('#starPicker button').forEach((item) => item.classList.toggle('is-selected', Number(item.dataset.rating) === selectedRating)); }));
$('#reviewForm').addEventListener('submit', (event) => { event.preventDefault(); reviews.push({ id: Date.now(), name: $('#reviewName').value.trim(), rating: selectedRating, date: new Date().toISOString().slice(0, 10), service: 'Занятия с Марией', text: $('#reviewText').value.trim() }); saveReviews(); renderReviews(); event.target.reset(); selectedRating = 5; $$('#starPicker button').forEach((item) => item.classList.toggle('is-selected', Number(item.dataset.rating) === 5)); closeModal('reviewModal'); showToast('Спасибо за ваш отзыв'); });
