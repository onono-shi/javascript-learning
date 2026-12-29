const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const ageInput = document.getElementById("age");
const phoneInput = document.getElementById("phone");
const postalCodeInput = document.getElementById("postalCode");
 
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const ageError = document.getElementById("ageError");
const phoneError = document.getElementById("phoneError");
const postalCodeError = document.getElementById("postalCodeError");

const result = document.getElementById("result");


function validateName(name) {
    if (name === ""){
        return "名前を入力してください";
    }

    return "";
}

function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        return "メールアドレスを入力してください";
    }

    if (!emailPattern.test(email)) {
        return "メールアドレスの形式が正しくありません";
    }

    return "";
}

function validatePassword(password) {
    if (password === "") {
        return "パスワードを入力してください";
    }

    if (password.length < 8) {
        return "8文字以上で入力してください";
    }

    if (!/\d/.test(password)) {
        return "数字を1文字以上含めてください";
    }

    if (!/[a-zA-Z]/.test(password)) {
        return "英字を1文字以上含めてください";
    }

    return "";
}

function validateAge(age) {
    if (age === "") {
        return "年齢を入力してください";
    }

    const numberAge = Number(age);

    if (numberAge < 0) {
        return "年齢が正しくありません";
    }

    if (!Number.isInteger(numberAge)) {
        return "年齢は整数で入力してください";
    }
    return "";
}

function validatePhone(phone) {
    if(phone === "") {
        return "電話番号を入力してください";
    }

    if (!/^\d{10,11}$/.test(phone)) {
        return "電話番号は10~11桁で入力してください";
    }

    return "";
}

function validatePostalCode(postalCode) {
    if (postalCode === "") {
        return "郵便番号を入力してください";
    }

    if (!/^\d{3}-\d{4}$/.test(postalCode)) {
        return "正しい形式で入力してください";
    }

    return "";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const age = ageInput.value.trim();
    const phone = phoneInput.value.trim();
    const postalCode = postalCodeInput.value.trim();

    const nameMessage = validateName(name);
    const emailMessage = validateEmail(email);
    const passwordMessage = validatePassword(password);
    const ageMessage = validateAge(age);
    const phoneMessage = validatePhone(phone);
    const postalCodeMessage = validatePostalCode(postalCode);
    
    const errors = {
        name: nameMessage,
        email: emailMessage,
        password: passwordMessage,
        age: ageMessage,
        phone: phoneMessage,
        postalCode: postalCodeMessage
    };

    const errorElements = {
        name: nameError,
        email: emailError,
        password: passwordError,
        age: ageError,
        phone: phoneError,
        postalCode: postalCodeError
    };

    for (const key in errors){
        errorElements[key].textContent = errors[key]
    }

    const hasError = Object.values(errors).some(message => message !== "");

    if (hasError) {
        return;
    }

    result.textContent = `${name}さん、登録ありがとうございます！`;

    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";
    ageInput.value = "";
    phoneInput.value = "";
    postalCodeInput.value = "";
});


function hasExpensiveProduct(products) {
    return products.some(product => product.price >= 10000);
}