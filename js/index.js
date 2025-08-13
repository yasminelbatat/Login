let exampleloginEmail1 = document.getElementById("exampleloginEmail1");
let exampleloginPassword1 = document.getElementById("exampleloginPassword1");
let alertMessageLogin = document.getElementById("alertmessage");
let loginbtn = document.getElementById("loginbtn");
let usercontainer = [];

if (localStorage.getItem("users") != null) {
    usercontainer = JSON.parse(localStorage.getItem("users"));
}

function login() {
    if (checkempty()) {
        alertmess("All inputs required", "red");
    }
    else if (checkemailpass()) {
        window.location.href = "index3.html"; // صفحة الترحيب
    }
    else {
        alertmess("Email or Password not correct", "red");
    }
}

function checkemailpass() {
    for (let i = 0; i < usercontainer.length; i++) {
        if (
            usercontainer[i].inputemail === exampleloginEmail1.value &&
            usercontainer[i].inputpassword === exampleloginPassword1.value
        ) {
            localStorage.setItem("inputname", usercontainer[i].inputname);
            return true;
        }
    }
    return false;
}

function alertmess(text, color) {
    alertMessageLogin.classList.replace("d-none", "d-block");
    alertMessageLogin.innerHTML = text;
    alertMessageLogin.style.color = color;
}

function checkempty() {
    return (exampleloginEmail1.value === "" || exampleloginPassword1.value === "");
}

loginbtn.addEventListener("click", function(e) {
    e.preventDefault(); // منع إعادة تحميل الصفحة
    login();
});
