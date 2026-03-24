function createStars() {
    const container = document.getElementById('stars');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2 + 'px';
        star.style.width = size; star.style.height = size;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 80 + 40) + 's';
        container.appendChild(star);
    }
}
createStars();

const LICENSES = ["KAAN-2026", "VIP-ACCESS"];
let currentUser = null;

function toggleAuth(isReg) {
    document.getElementById('register-fields').classList.toggle('hidden', !isReg);
    document.getElementById('login-fields').classList.toggle('hidden', isReg);
    document.getElementById('auth-title').innerText = isReg ? "Sign Up" : "Login";
}

function handleRegister() {
    const user = document.getElementById('reg-user').value;
    const lic = document.getElementById('reg-license').value;
    if (LICENSES.includes(lic)) {
        currentUser = { user: user, pass: document.getElementById('reg-pass').value };
        alert("Registration Successful!");
        toggleAuth(false);
    } else { alert("Invalid License Key!"); }
}

function handleLogin() {
    const user = document.getElementById('login-user').value;
    if (currentUser && user === currentUser.user) {
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');
        document.getElementById('user-display').innerText = user;
    } else { alert("User not found!"); }
}

function launchCheat(type) {
    // Bu komut bilgisayardaki Launcher'ı tetikler
    window.location.href = "kaanlauncher://" + type;
}