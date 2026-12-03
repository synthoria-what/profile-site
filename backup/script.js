// Storage key
const STORAGE_KEY = 'profile_site_data';
const AUTH_KEY = 'profile_site_auth';

// Initial data
const defaultData = {
    name: 'Francisco Daniel Neri Estrada',
    status: 'Был в сети сегодня в 00:17',
    rating: '4,89',
    reviewCount: 72,
    region: 'Челябинск',
    format: 'Дистанционно',
    about: `Hola! Я очень гибкий преподаватель; мы всегда можем договориться о времени уроков. Я преподаю интересно, весело и познавательно. Я люблю свою профессию.

У меня более 9 лет опыта, я обучаю маленьких детей и взрослых, все цели достижимы — работать, путешествовать, жить в иностранной стране, я бы хотел быть вашим учителем и вместе учить испанский, кстати — принимаю оплата usdt крипто — ....

Я живу в России уже более 11 лет, понимаю русский язык, что облегчает мне обучение иностранца испанскому, а не только испанским книгам. Для каждого ученика я готовлю специальный урок в соответствии с потребностями ученика.`,
    education: [
        {
            id: 1,
            title: 'Licenciatura en lenguas extranjeras, especialidad el español',
            year: 2007,
            duration: '19 лет'
        }
    ],
    experience: [
        {
            id: 1,
            title: 'Репетиторством занимается с 2014 года',
            year: 2014,
            duration: '12 лет'
        },
        {
            id: 2,
            title: 'На сервисе с апреля 2017 г.',
            year: 2017,
            duration: '9 лет',
            verified: true
        }
    ],
    achievements: [
        {
            id: 1,
            title: 'Сертификат о владении русским языком',
            year: 2015
        },
        {
            id: 2,
            title: 'Сертификат о владении русским языком',
            year: 2017
        },
        {
            id: 3,
            title: 'Сертификат EESL – Enseñanza de Español Como Segunda Lengua, Мексика',
            year: 2007
        },
        {
            id: 4,
            title: 'Носитель испанского языка (Мексика)',
            year: null
        }
    ],
    services: [
        { id: 1, name: 'Испанский язык', price: '1800 ₽/60 мин.' },
        { id: 2, name: 'Подготовка к экзаменам', price: '1800 ₽/60 мин.' },
        { id: 3, name: 'Подготовка к олимпиадам', price: '1800 ₽/60 мин.' }
    ],
    reviews: [
        {
            id: 1,
            username: 'Денис',
            stars: 5,
            date: '15 ноября 2026',
            service: 'Испанский язык',
            text: 'Францисско отличный преподаватель испанского ❤️',
            response: 'Все супер'
        },
        {
            id: 2,
            username: 'Халилова Елена Александровна',
            stars: 5,
            date: '18 июля 2026',
            service: 'Подготовка к экзаменам • Международные экзамены по испанскому • DELE',
            text: 'Я прошла пока всего два урока с Францисско Даниэлем, но уже поняла большим впечатлением. Он очень тонко чувствует уровень ученика и понимает, что именно нужно в данный момент. Занятия проходят легко, интересно и при этом действительно полезно. Особенно рекомендую тем, кто хочет заниматься с носителем языка, который к тому же хорошо понимает русский. С Францисско хочется продолжать учиться!'
        }
    ],
    photoData: null
};

let currentData = { ...defaultData };
let isEditing = false;

// Initialize app
function init() {
    checkAuth();
}

// Generate random password
function generatePassword() {
    return Math.random().toString(36).slice(2, 10).toUpperCase();
}

// Check authentication
function checkAuth() {
    const auth = JSON.parse(localStorage.getItem(AUTH_KEY));

    if (!auth) {
        // First time - show registration
        showAuth('register');
    } else {
        // Show login
        showAuth('login');
    }
}

// Show auth form
function showAuth(mode) {
    const authContainer = document.getElementById('authContainer');
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const authMessage = document.getElementById('authMessage');

    authContainer.classList.remove('hidden');
    document.getElementById('appContainer').classList.add('hidden');

    if (mode === 'register') {
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
        authMessage.textContent = 'Создайте пароль для входа в профиль';
    } else {
        registerForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
        authMessage.textContent = 'Введите пароль для входа';
    }
}

// Register new user
function register() {
    const password = document.getElementById('registerPassword').value;

    if (!password) {
        alert('Введите пароль');
        return;
    }

    if (password.length < 4) {
        alert('Пароль должен быть не менее 4 символов');
        return;
    }

    const auth = {
        password: password,
        createdAt: new Date().toISOString()
    };

    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));

    showApp();
}

// Login
function login() {
    const password = document.getElementById('loginPassword').value;
    const auth = JSON.parse(localStorage.getItem(AUTH_KEY));

    if (!password) {
        alert('Введите пароль');
        return;
    }

    if (password !== auth.password) {
        alert('Неверный пароль');
        return;
    }

    showApp();
}

// Show main app
function showApp() {
    document.getElementById('authContainer').classList.add('hidden');
    document.getElementById('appContainer').classList.remove('hidden');

    // Load data
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        currentData = JSON.parse(saved);
    }

    renderProfile();
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('editToggle').addEventListener('click', toggleEdit);
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('photoInput').addEventListener('change', handlePhotoChange);
}

// Toggle edit mode
function toggleEdit() {
    isEditing = !isEditing;

    if (isEditing) {
        enterEditMode();
    } else {
        cancelEdit();
    }
}

// Enter edit mode
function enterEditMode() {
    document.body.classList.add('editing');
    document.getElementById('editFooter').classList.add('active');
    document.getElementById('editToggle').textContent = 'Отмена';

    // Show edit fields
    showEditFields();
    document.getElementById('photoEditBtn').classList.remove('hidden');
}

// Show edit fields
function showEditFields() {
    // Name
    document.getElementById('displayName').classList.add('hidden');
    document.getElementById('editName').classList.add('active');
    document.getElementById('editName').value = currentData.name;

    // Status
    document.getElementById('displayStatus').classList.add('hidden');
    document.getElementById('editStatus').classList.add('active');
    document.getElementById('editStatus').value = currentData.status;

    // Region
    document.getElementById('displayRegion').classList.add('hidden');
    document.getElementById('editRegion').classList.add('active');
    document.getElementById('editRegion').value = currentData.region;

    // Format
    document.getElementById('displayFormat').classList.add('hidden');
    document.getElementById('editFormat').classList.add('active');
    document.getElementById('editFormat').value = currentData.format;

    // About
    document.getElementById('displayAbout').classList.add('hidden');
    document.getElementById('editAbout').classList.add('active');
    document.getElementById('editAbout').value = currentData.about;

    // Show add buttons
    document.getElementById('addEducationBtn').classList.remove('hidden');
    document.getElementById('addExperienceBtn').classList.remove('hidden');
    document.getElementById('addAchievementBtn').classList.remove('hidden');
    document.getElementById('addServiceBtn').classList.remove('hidden');
}

// Save changes
function saveChanges() {
    currentData.name = document.getElementById('editName').value;
    currentData.status = document.getElementById('editStatus').value;
    currentData.region = document.getElementById('editRegion').value;
    currentData.format = document.getElementById('editFormat').value;
    currentData.about = document.getElementById('editAbout').value;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));

    isEditing = false;
    document.body.classList.remove('editing');
    document.getElementById('editFooter').classList.remove('active');
    document.getElementById('editToggle').textContent = 'Редактировать';
    document.getElementById('photoEditBtn').classList.add('hidden');

    renderProfile();
}

// Cancel edit
function cancelEdit() {
    isEditing = false;
    document.body.classList.remove('editing');
    document.getElementById('editFooter').classList.remove('active');
    document.getElementById('editToggle').textContent = 'Редактировать';
    document.getElementById('photoEditBtn').classList.add('hidden');

    renderProfile();
}

// Handle photo change
function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        currentData.photoData = event.target.result;
        renderPhotoDisplay();
    };
    reader.readAsDataURL(file);
}

// Render photo
function renderPhotoDisplay() {
    const photoEl = document.getElementById('profilePhotoDisplay');
    if (currentData.photoData) {
        photoEl.style.backgroundImage = `url(${currentData.photoData})`;
        photoEl.style.backgroundSize = 'cover';
        photoEl.style.backgroundPosition = 'center';
    }
}

// Render profile
function renderProfile() {
    // Update basic info
    document.getElementById('displayName').textContent = currentData.name;
    document.getElementById('displayStatus').textContent = currentData.status;
    document.getElementById('displayRating').textContent = currentData.rating;
    document.getElementById('reviewCount').textContent = currentData.reviewCount + ' отзыва';
    document.getElementById('displayRegion').textContent = currentData.region;
    document.getElementById('displayFormat').textContent = currentData.format;

    // Update about
    const aboutEl = document.getElementById('displayAbout');
    aboutEl.innerHTML = currentData.about
        .split('\n\n')
        .map(p => `<p>${p.trim()}</p>`)
        .join('');

    // Render photo
    renderPhotoDisplay();

    // Render education
    renderList('educationItems', currentData.education, 'education');

    // Render experience
    renderList('experienceItems', currentData.experience, 'experience');

    // Render achievements
    renderList('achievementItems', currentData.achievements, 'achievements');

    // Render services
    renderServices();

    // Render reviews
    renderReviews();
}

// Render list items (education, experience, achievements)
function renderList(elementId, items, type) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'list-item';

        let content = `
            <span class="list-item-icon ${type === 'experience' && item.verified ? 'checked' : 'bullet'}">
                ${type === 'experience' && item.verified ? '✓' : '•'}
            </span>
            <div>
                <div class="item-label">${item.title}</div>
        `;

        if (item.year) {
            content += `<div class="item-meta">c ${item.year} г.${item.duration ? ` (${item.duration})` : ''}</div>`;
        }

        content += '</div>';

        if (isEditing) {
            content += `<button class="item-delete-btn" onclick="deleteItem('${type}', ${item.id})">×</button>`;
        }

        div.innerHTML = content;
        container.appendChild(div);
    });
}

// Render services
function renderServices() {
    const tbody = document.querySelector('.services-table tbody');
    tbody.innerHTML = '';

    currentData.services.forEach(service => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${service.name}</td>
            <td>${service.price}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Render reviews
function renderReviews() {
    const container = document.getElementById('reviewsContainer');
    container.innerHTML = '';

    document.getElementById('reviewsTitle').textContent = `Отзывы ${currentData.reviews.length}`;

    currentData.reviews.forEach(review => {
        const div = document.createElement('div');
        div.className = 'review-item';

        const stars = '★'.repeat(review.stars);
        div.innerHTML = `
            <div class="review-stars">${stars}</div>
            <div class="review-meta">${review.date}</div>
            <div class="review-username">${review.username}</div>
            <div class="review-service">${review.service}</div>
            <div class="review-text">${review.text}</div>
            ${review.response ? `<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid #e0e0e0; font-size: 13px; color: #666;"><strong>Ответ специалиста:</strong> ${review.response}</div>` : ''}
        `;

        container.appendChild(div);
    });
}

// Delete item
function deleteItem(type, id) {
    if (confirm('Удалить этот элемент?')) {
        currentData[type] = currentData[type].filter(item => item.id !== id);
        renderList(type + 'Items', currentData[type], type);
    }
}

// Logout
function logout() {
    if (confirm('Выйти из аккаунта?')) {
        isEditing = false;
        document.body.classList.remove('editing');
        checkAuth();
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
