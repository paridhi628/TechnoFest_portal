let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("contactName").value.trim();
    let email = document.getElementById("contactEmail").value.trim();
    let message = document.getElementById("contactMessage").value.trim();

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return;
    }

    if (message === "") {
        alert("Please enter your message");
        return;
    }
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);
    alert("Your message has been submitted successfully!");

    contactForm.reset();

});