const passwordInput = document.getElementById('passwordInput');
const strengthBar = document.getElementById('strengthBar');
const strengthFill = document.getElementById('strengthFill');
const strengthLabel = document.getElementById('strengthLabel');

const lengthRule = document.getElementById('lengthRule');
const upperRule = document.getElementById('upperRule');
const numberRule = document.getElementById('numberRule');
const specialRule = document.getElementById('specialRule');

passwordInput.addEventListener('input', function () {
    const password = passwordInput.value;

    const hasLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);

    updateRule(lengthRule, hasLength, 'At least 8 characters');
    updateRule(upperRule, hasUpper, 'At least one uppercase letter');
    updateRule(numberRule, hasNumber, 'At least one number');
    updateRule(specialRule, hasSpecial, 'At least one special character (!@#$%^&*)');

    const score = [hasLength, hasUpper, hasNumber, hasSpecial]
        .filter(Boolean).length;

    if (password.length === 0) {
        setStrength('', '#eee', 0);
    } else if (score === 1) {
        setStrength('Weak', '#ef4444', 25);
    } else if (score === 2) {
        setStrength('Fair', '#f97316', 50);
    } else if (score === 3) {
        setStrength('Good', '#eab308', 75);
    } else if (score === 4) {
        setStrength('Strong', '#22c55e', 100);
    }
});

function setStrength(text, color, width) {
    strengthFill.style.width = width + '%';
    strengthFill.style.background = color;
    strengthLabel.textContent = text;
    strengthLabel.style.color = color;
}

function updateRule(element, passed, text) {
    element.textContent = (passed ? '✅ ' : '❌ ') + text;
    element.style.color = passed ? 'green' : '#555';
}