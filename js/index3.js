let welcomemessage = document.getElementById("welcomemessage");
let logoutbtn = document.getElementById("logoutbtn");

if (localStorage.getItem("inputname") != null) {
    welcomemessage.innerHTML = `Welcome ${localStorage.getItem("inputname")}`;
} else {
    welcomemessage.innerHTML = "Welcome Guest";
}

function logout() {
    localStorage.removeItem("inputname");
    window.location.href = "index.html";
}

logoutbtn.addEventListener("click", logout);
