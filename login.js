
function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "12345") {

        alert("Login successful!");

        window.location.href = "./admin.html";

    } else {

        document.getElementById("message").innerHTML =
            "Invalid Username or Password";

    }
}
