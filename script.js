// Yıldızları oluşturma
function createStars() {
    const container = document.getElementById('stars');
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2 + 'px';
        star.style.width = size;
        star.style.height = size;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 50 + 50) + 's';
        container.appendChild(star);
    }
}
createStars();

// --- SİSTEM AYARLARI ---
const VALID_LICENSES = ["KAAN-2026", "PREMIUM-FREE", "MODERN-SITE"]; // Buraya istediğin lisansları ekle
let registeredUser = null;

function showLogin() {
    document.getElementById('register-section').classList.add('hidden');
    document.getElementById('login-section').classList.remove('hidden');
}

function handleRegister() {
    const user = document.getElementById('reg-user').value;
    const pass = document.getElementById('reg-pass').value;
    const lic = document.getElementById('reg-license').value;

    if (!VALID_LICENSES.includes(lic)) {
        alert("Hatalı Lisans Anahtarı! Lütfen geçerli bir anahtar satın alın.");
        return;
    }

    if (user && pass) {
        registeredUser = { user, pass };
        alert("Kayıt Başarılı! Şimdi giriş yapabilirsiniz.");
        showLogin();
    } else {
        alert("Lütfen tüm alanları doldurun.");
    }
}

function handleLogin() {
    const user = document.getElementById('login-user').value;
    const pass = document.getElementById('login-pass').value;

    if (registeredUser && user === registeredUser.user && pass === registeredUser.pass) {
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');
        document.getElementById('user-display').innerText = user;
    } else {
        alert("Hatalı kullanıcı adı veya şifre!");
    }
}

function startProgram() {
    alert("Lütfen önce Launcher'ı indirin ve arka planda çalıştırın!");
}