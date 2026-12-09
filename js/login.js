// Get HTML elements
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// Get registration input fields
const registerName = document.getElementById("registerName");
const registerEmail = document.getElementById("registerEmail");
const registerRole = document.getElementById("registerRole");
const registerPassword = document.getElementById("registerPassword");
const confirmPassword = document.getElementById("confirmPassword");

// Get login input fields
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

// SHOW REGISTRATION FORM
showRegister.addEventListener("click", function (event) {

    loginForm.style.display="none";

    registerForm.style.display="block";

});

// SHOW LOGIN FORM
showLogin.addEventListener("click", function (event) {

    registerForm.style.display="none";

    loginForm.style.display="block";

});

// REGISTRATION PAGE
registerForm.addEventListener("submit", function (event) {

    // Get input from the user
    let name = registerName.value;

    let email = registerEmail.value.toLowerCase();

    let role = registerRole.value;

    let password = registerPassword.value;

    let confirm = confirmPassword.value;



    // Check whether passwords match
    if (password !== confirm) {

        alert("Passwords do not match!");

        return;

    }

    // Get existing users from localStorage
    let users = JSON.parse(localStorage.getItem("users"));


    // Check whether email already exists
    let existingUser = null;

    for (let i = 0; i < users.length; i++) {

        if (users[i].email === email) {
            existingUser = users[i];
            break;
        }

    }

    if (existingUser) {

        alert("This email is already registered!");

        return;

    }

    // Create new user
    let newUser = {

        name: name,

        email: email,

        password: password,

        role: role

    };

    // Add new user to users array
    users.push(newUser);


    // Store users in localStorage
    localStorage.setItem("users", JSON.stringify(users));



    alert("Registration successful! Please login.");



    // Clear registration form
    registerForm.reset();



    // Show login form
    registerForm.style.display = "none"; 

    loginForm.style.display="block";


});




// LOGIN FUNCTION
loginForm.addEventListener("submit", function (event) {

    // Get entered login details
    let email = loginEmail.value.toLowerCase();

    let password = loginPassword.value;

    let confirm = confirmPassword.value;

    // Get registered users
    let users = JSON.parse(localStorage.getItem("users"));



    // Check email and password
    if(password!=confirm){
        alert("The Password is doesn't match");
        return;
    }
    
    let user = null;
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === password) {
            user = users[i];
            break;
        }
    }



    // Check whether user exists
    if (user) {

        alert("Login successful! Welcome " + user.name);



        // Store logged-in user details
        let loggedInUser = {

            name: user.name,

            email: user.email,

            role: user.role

        };



        localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

        // Redirect based on user role
        if (user.role === "student") {

            window.location.href = "student/dashboard.html";

        }

        else if (user.role === "trainer") {

            window.location.href = "trainer/dashboard.html";

        }

    }

    else {

        alert("Invalid email or password!");

    }

});

