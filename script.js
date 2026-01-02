function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    document.getElementById("result").innerHTML =
        "Registered Successfully: " + name + " (" + email + ")";
}