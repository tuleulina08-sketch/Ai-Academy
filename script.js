// 1. ПАЙДАЛАНУШЫНЫҢ КІРГЕНІН ТЕКСЕРУ
const currentUser = localStorage.getItem('currentUserEmail');

// 2. БЕТ ЖҮКТЕЛГЕНДЕ ОРЫНДАЛАТЫН ФУНКЦИЯЛАР
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();      // Жүйеге кіргенін тексеру
    updateProfile();  // Профиль деректерін жаңарту
    checkCoursesProgress();  // Курстар бетіндегі прогресті тексеру
});

// 3. АВТОРИЗАЦИЯНЫ ТЕКСЕРУ (Логинсіз өткізбеу)
function checkAuth() {
    const isLoginPage = window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/');
    const isSignupPage = window.location.pathname.includes('signup.html');

    if (!currentUser && !isLoginPage && !isSignupPage) {
        window.location.href = 'index.html';
    }
}

// 4. ПРОФИЛЬ ДЕРЕКТЕРІН ЖАҢАРТУ (profile.html үшін)
function updateProfile() {
    const nameDisplay = document.querySelector('.profile-card h2');
    if (nameDisplay) {
        const savedName = localStorage.getItem('userName') || "Студент";
        nameDisplay.innerText = savedName;
    }

    if (currentUser) {
        // --- НЕЙРОНДЫҚ ЖЕЛІЛЕР ПРОГРЕСІ ---
        const nnProg = localStorage.getItem(`${currentUser}_neural_progress`) || 0;
        const nnBar = document.getElementById('nn-bar-fill');
        const nnPerc = document.getElementById('nn-perc');
        if (nnBar) nnBar.style.width = nnProg + "%";
        if (nnPerc) nnPerc.innerText = nnProg + "%";

        // --- DATA SCIENCE ПРОГРЕСІ ---
        const dsProg = localStorage.getItem(`${currentUser}_ds_progress`) || 0;
        const dsBar = document.getElementById('ds-bar-fill');
        const dsPerc = document.getElementById('ds-perc');
        if (dsBar) dsBar.style.width = dsProg + "%";
        if (dsPerc) dsPerc.innerText = dsProg + "%";

        // --- СЕРТИФИКАТТАРДЫ ТЕКСЕРУ ---
        const checkCert = (courseId, elementId) => {
            const isPassed = localStorage.getItem(`${currentUser}_passed_${courseId}`);
            const certElement = document.getElementById(elementId);
            if (isPassed === 'true' && certElement) {
                certElement.classList.remove('locked');
                certElement.innerHTML = `
                    <span class="cert-icon">📜</span>
                    <p>${courseId.toUpperCase()} Сертификат ✅</p>
                    <a href="certificate.html?course=${courseId}" class="btn-main" style="text-decoration:none; font-size:10px; padding:5px;">Көру</a>
                `;
            }
        };

        checkCert('neural', 'cert-neural');
        checkCert('ds', 'cert-ds');
    }
}

// 5. КУРСТАР БЕТІНДЕГІ КАРТОЧКАЛАРДЫ ЖАҢАРТУ (courses.html үшін)
function checkCoursesProgress() {
    if (!currentUser) return;

    // Сенде бар курстар тізімі
    const activeCourses = ['neural', 'ds', 'nlp'];
    
    activeCourses.forEach(id => {
        const isPassed = localStorage.getItem(`${currentUser}_passed_${id}`);
        if (isPassed === 'true') {
            // Сол курстың карточкасын тауып, белгі қоямыз
            const courseLink = document.querySelector(`a[href*="course=${id}"]`);
            if (courseLink) {
                const card = courseLink.closest('.course-card');
                if (card) {
                    card.style.border = "2px solid #00ff88";
                    const btn = card.querySelector('.btn-study');
                    if (btn) btn.innerText = "Аяқталды ✅";
                }
            }
        }
    });
}

// 6. ШЫҒУ (LOGOUT)
function logout() {
    localStorage.removeItem('currentUserEmail');
    window.location.href = 'index.html';
}

// Шығу батырмасына оқиға байлау
const logoutBtn = document.querySelector('.nav-btn-login');
if (logoutBtn && logoutBtn.innerText.includes('Шығу')) {
    logoutBtn.onclick = (e) => {
        e.preventDefault();
        logout();
    };
}