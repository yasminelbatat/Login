let InputName = document.getElementById("exampleInputName");
let InputEmail1 = document.getElementById("exampleInputEmail1");
let InputPassword1 = document.getElementById("exampleInputPassword1");
let signupbtn = document.getElementById("signupbtn");
let alertMessage = document.getElementById("alertmessage");
let usercontainer = [];

// تحميل بيانات المستخدمين من localStorage
if (localStorage.getItem("users") != null) {
    usercontainer = JSON.parse(localStorage.getItem("users"));
}

function signup() {
    let data = {
        inputname: InputName.value,
        inputemail: InputEmail1.value,
        inputpassword: InputPassword1.value
    };

    if (checkempty()) {
        alertmess("All inputs required", "red");
    }
    else if (checkemailexist()) {
        alertmess("Email already exists", "red");
    }
    else {
        usercontainer.push(data);
        localStorage.setItem("users", JSON.stringify(usercontainer));
        clr();
        alertmess("Success", "green");
    }
}

function alertmess(text, color) {
    alertMessage.classList.replace("d-none", "d-block");
    alertMessage.innerHTML = text;
    alertMessage.style.color = color;
}

function clr() {
    InputName.value = "";
    InputEmail1.value = "";
    InputPassword1.value = "";
}

function checkempty() {
    return (InputName.value === "" || InputEmail1.value === "" || InputPassword1.value === "");
}

function checkemailexist() {
    for (let i = 0; i < usercontainer.length; i++) {
        if (usercontainer[i].inputemail === InputEmail1.value) {
            return true;
        }
    }
    return false;
}

signupbtn.addEventListener('click', function(e) {
    e.preventDefault(); // منع إعادة تحميل الصفحة
    signup();
});
