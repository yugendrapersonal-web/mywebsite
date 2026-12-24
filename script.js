
function welcomeUser() {
    alert("Welcome to my professional website!");
}

function changeColor() {
    document.body.style.backgroundColor = "#263449";
}

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message is ready.");

    document.getElementById("contactForm").reset();

});
