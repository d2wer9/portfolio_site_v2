

const terminal = document.getElementById('terminal');
const screen   = document.getElementById('screen');
const powerBtn = document.getElementById('power-off');
const output   = document.getElementById('output');

// === Сохранение темы ===
if (localStorage.getItem('theme') === 'sepia') {
    document.body.classList.add('sepia-theme');
    document.body.classList.remove('terminal-theme');
}

// === Сохранение состояния выключения ===
const isPoweredOff = localStorage.getItem('poweredOff') === 'true';
if (isPoweredOff) {
    terminal.classList.add('powered-off');
    screen.style.opacity = '0';
    powerBtn.textContent = '⏻ ON';
} else {
    screen.style.opacity = '1';
}

// === Переключение темы с плавным затуханием CRT-эффекта ===
document.getElementById('theme-toggle').addEventListener('click', () => {
    const body = document.body;
    body.classList.add('theme-changing');

    setTimeout(() => {
        body.classList.toggle('terminal-theme');
        body.classList.toggle('sepia-theme');
        localStorage.setItem('theme', body.classList.contains('sepia-theme') ? 'sepia' : 'terminal');

        setTimeout(() => {
            body.classList.remove('theme-changing');
        }, 400);
    }, 450);
});

// === Кнопка выключения (плавная версия) ===
powerBtn.addEventListener('click', () => {
    if (terminal.classList.contains('powered-off')) {
        terminal.classList.remove('powered-off');
        screen.style.opacity = '1';
        powerBtn.textContent = '⏻ OFF';
        localStorage.setItem('poweredOff', 'false');
    } else {
        screen.style.opacity = '0';
        setTimeout(() => {
            terminal.classList.add('powered-off');
        }, 800);
        powerBtn.textContent = '⏻ ON';
        localStorage.setItem('poweredOff', 'true');
    }
});

// === Кнопка "Код" — я наконец сделал так чтобы она поддерживала 4 кода ===
document.getElementById('code-btn').addEventListener('click', () => {
    const code = prompt("Введите код:");

    if (!code) return;

    const validCodes = [
        "code",
        "111",
        "11223344",
        "454743"
    ];

    // Приводим введённый код к нижнему регистру для удобства
    if (validCodes.includes(code.toLowerCase())) {
        window.location.href = "secret.html";
    } else {
        alert("Неверный код");
    }
});

// === Typing эффект ===
if (output) {
    const originalHTML = output.innerHTML;
    const textToType = output.textContent.trim();

    output.innerHTML = '';

    let i = 0;
    const interval = setInterval(() => {
        if (i < textToType.length) {
            output.textContent += textToType[i];
            i++;
        } else {
            clearInterval(interval);
            output.innerHTML = originalHTML;
        }
    }, 10);
}