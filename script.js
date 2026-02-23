const passwordInput = document.getElementById('passwordInput');
const strengthFill = document.getElementById('strengthFill');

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
        setStrength('#eee', 0,);
    } else if (score === 1) {
        setStrength('#ef4444', 25, 'red');
    } else if (score === 2) {
        setStrength('#f97316', 50, 'orange');
    } else if (score === 3) {
        setStrength('#eab308', 75, '#ca8a04');
    } else if (score === 4) {
        setStrength('#22c55e', 100, 'green');
    }
});

function setStrength(label, color, width, textColor) {
    strengthFill.style.width = width + '%';
    strengthFill.style.background = color;
    strengthLabel.textContent = label;
    strengthLabel.style.color = textColor;
}

function updateRule(element, passed, text) {
    element.textContent = (passed ? '✅ ' : '❌ ') + text;
    element.style.color = passed ? 'green' : '#555';
}