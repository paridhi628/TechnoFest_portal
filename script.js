
let form = document.getElementById("registrationform");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let college = document.getElementById("college").value.trim();
    let eventName = document.getElementById("event").value;

    // Name validation
    if (name === "") {
        alert("Please enter your name");
        return;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return;
    }

    // Phone validation
    let phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
        alert("Phone number must contain exactly 10 digits");
        return;
    }

    // College validation
    if (college === "") {
        alert("Please enter your college name");
        return;
    }

    // Event validation
    if (eventName === "") {
        alert("Please select an event");
        return;
    }

    // Successful submission
    alert("Registration Successful!");

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("College:", college);
    console.log("Event:", eventName);

    form.reset();

});
