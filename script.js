const form = document.getElementById("studentForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    message.innerHTML = `✅ Registration Successful!<br>Welcome, <b>${name}</b>.`;

    form.reset();
});