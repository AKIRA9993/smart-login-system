//1-GRAB ELEMENTS
var loginForm = document.getElementById('loginForm');
var signupForm = null;
var msgBox = document.getElementById('msg');

//2-Global Array To store users (will load from localStorage if it exists)
var users = [];

var editIndex = -1; // -1 means we're adding a new one

//3-if condition that checks if there's data in local storage and if there is, it will load it
if (localStorage.getItem('users') !== null) {
    users = JSON.parse(localStorage.getItem('users'));
    console.log('Users loaded from localStorage:', users);
} else {
    console.log('No users found in localStorage');
}

function switchToSignup() {
    //finds the login page container and hides it
    document.querySelector('.container').classList.add('d-none');

    //fills the empty container with the sign up form
    document.getElementById('pagesContainer').innerHTML = `
    <div class="container">
        <div class="login-card">
            <h1 class="login-title">Smart Login<br>System</h1>
            <div id="signupMsgBox"></div>
            <form id="signupForm">
                <div class="form-group">
                    <input type="text" placeholder="Enter your name">
                    <small class="error-msg"></small>
                </div>
                <div class="form-group">
                    <input type="email" placeholder="Enter your email">
                    <small class="error-msg"></small>
                </div>
                <div class="form-group">
                    <input type="password" placeholder="Enter your password">
                    <small class="error-msg"></small>
                </div>
                <button type="submit" class="login-btn">Sign Up</button>
                <div class="signup-link">  
                    <p>Already have an account? <a onclick="switchToLogin()">Login</a></p>
                </div>
            </form>
        </div>
    </div>
    `;

    signupForm = document.getElementById('signupForm');
    signupForm.addEventListener('submit', handleSignup);
}

//4-validation of name
function validateName(name) {
    var namePattern = /^.{3,}$/;
    return namePattern.test(name);
}

//5-validation of email
function validateEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

//6-validation of password
function validatePassword(password) {
    return password.length >= 6;
}

//7-validation inputs for signup
function validateSignupInputs() {
    var form = document.getElementById('signupForm');
    var nameInput = form.querySelector('input[type="text"]');
    var emailInput = form.querySelector('input[type="email"]');
    var passwordInput = form.querySelector('input[type="password"]');
    var signupMsgBox = document.getElementById('signupMsgBox');

    //checking if fields are empty
    if (nameInput.value === "" || emailInput.value === "" || passwordInput.value === "") {
        signupMsgBox.innerHTML = `<div class="alert alert-danger">Please fill all fields!</div>`;
        return false;
    }

    //checking if name length is valid
    if (!validateName(nameInput.value)) {
        signupMsgBox.innerHTML = `<div class="alert alert-danger">Name must be at least 3 characters!</div>`;
        return false;
    }

    //checking if email is valid
    if (!validateEmail(emailInput.value)) {
        signupMsgBox.innerHTML = `<div class="alert alert-danger">Please enter a valid email (example@domain.com)!</div>`;
        return false;
    }

    //checking if password is valid
    if (!validatePassword(passwordInput.value)) {
        signupMsgBox.innerHTML = `<div class="alert alert-danger">Password must be at least 6 characters!</div>`;
        return false;
    }

    //checking if email already exists
    for(var i = 0; i < users.length; i++) {
        if(users[i].email === emailInput.value) {
            signupMsgBox.innerHTML = `<div class="alert alert-danger">This email is already registered!</div>`;
            return false;
        }
    }

    //clearing error messages if all validations are valid
    signupMsgBox.innerHTML = "";
    return true;
}

//8-handle signup
function handleSignup(e) {
    e.preventDefault();

    if (!validateSignupInputs()) {
        return;
    }

    var form = document.getElementById('signupForm');
    var nameInput = form.querySelector('input[type="text"]');
    var emailInput = form.querySelector('input[type="email"]');
    var passwordInput = form.querySelector('input[type="password"]');

    //creating user object
    var user = {
        name: nameInput.value,
        email: emailInput.value,
        password: passwordInput.value
    };

    //adding user to array
    users.push(user);

    //saving to localStorage
    localStorage.setItem('users', JSON.stringify(users));
    console.log('User registered and saved to localStorage:', user);

    //clearing inputs
    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";

    //switching back to login
    switchToLogin();
}

// 9-Switch to Login Page
function switchToLogin() {
    document.getElementById('pagesContainer').innerHTML = '';
    document.querySelector('.container').classList.remove('d-none');
    loginForm.reset();
    
    //clear any error messages
    if(msgBox) {
        msgBox.innerHTML = "";
    }
}

//10-validation inputs for login
function validateLoginInputs() {
    var emailInput = document.querySelector('input[type="email"]');
    var passwordInput = document.querySelector('input[type="password"]');

    //checking if fields are empty
    if (emailInput.value === "" || passwordInput.value === "") {
        msgBox.innerHTML = `<div class="alert alert-danger">Please fill all fields!</div>`;
        return false;
    }

    //checking if email is valid
    if (!validateEmail(emailInput.value)) {
        msgBox.innerHTML = `<div class="alert alert-danger">Please enter a valid email!</div>`;
        return false;
    }

    //checking if password is valid
    if (!validatePassword(passwordInput.value)) {
        msgBox.innerHTML = `<div class="alert alert-danger">Password must be at least 6 characters!</div>`;
        return false;
    }

    msgBox.innerHTML = "";
    return true;
}

//11-handle login page
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    if (!validateLoginInputs()) {
        return;
    }

    var emailInput = document.querySelector('input[type="email"]');
    var passwordInput = document.querySelector('input[type="password"]');

    // Check if user exists with matching credentials using for loop
    var user = null;
    var emailFound = false;
    
    for(var i = 0; i < users.length; i++) {
        if(users[i].email === emailInput.value) {
            emailFound = true;
            if(users[i].password === passwordInput.value) {
                user = users[i];
                break;
            }
        }
    }
    
    if(user) {
        console.log('Login successful for user:', user.name);
        switchToWelcome(user.name);
    } else {
        emailInput.classList.add('is-invalid');
        passwordInput.classList.add('is-invalid');
        
        if(emailFound) {
            msgBox.innerHTML = `<div class="alert alert-danger">Email found but password is incorrect!</div>`;
        } else {
            msgBox.innerHTML = `<div class="alert alert-danger">Email not registered. Please sign up first!</div>`;
        }
    }
});

//12-Switch to Welcome Page
function switchToWelcome(userName) {
    document.querySelector('.container').classList.add('d-none');
    document.getElementById('pagesContainer').innerHTML = `
        <nav class="navbar">
            <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <a class="navbar-brand">SMART LOGIN</a>
                <button class="logout-btn" onclick="logout()">Logout</button>
            </div>
        </nav>
        <div class="welcome-container">
            <div class="welcome-card">
                <h1 class="welcome-text">Welcome ${userName}</h1>
            </div>
        </div>
    `;
}

//13-Logout
function logout() {
    document.getElementById('pagesContainer').innerHTML = '';
    document.querySelector('.container').classList.remove('d-none');
    loginForm.reset();
    
    if(msgBox) {
        msgBox.innerHTML = "";
    }
    console.log('User logged out');
}