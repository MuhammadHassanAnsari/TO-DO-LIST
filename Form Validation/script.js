let form = document.querySelector("#signup-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.querySelector("#name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let password = document.querySelector("#password").value;


    if (name === "") {
        alert("Name is required");
        document.querySelector("#name").style.border = "2px solid red";
    }
    else if (email === "") {
        alert("Email is required");
    }
    else if (password.length < 8) {
        alert("Password must be at least 8 characters");
    }
    else {
        alert("Registration Successful!");
    }
});