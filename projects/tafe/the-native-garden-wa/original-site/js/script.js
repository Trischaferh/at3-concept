"use strict";

// Get the form
var form = document.getElementById("contactForm");

// When the form is submitted, run this function
form.onsubmit = function (e) {
    e.preventDefault(); // Prevents the form from actually submitting

    // Get the input values
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var subject = document.getElementById("subject").value;
    var message = document.getElementById("message").value;

    // Reset previous error messages (manually handle each field)
    resetError("name");
    resetError("email");
    resetError("subject");
    resetError("message");

    var hasError = false;

    // Regex patterns
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var namePattern = /^[a-zA-Z\s\-]+$/;
    var subjectPattern = /^[\w\s.,!?'-]{3,100}$/;

    // Validate Name
    if (name === "") {
        showError("name", "Name is required.");
        hasError = true;
    } else if (!namePattern.test(name)) {
        showError("name", "Name can only contain letters, spaces, or hyphens.");
        hasError = true;
    }

    // Validate Email
    if (email === "") {
        showError("email", "Email is required.");
        hasError = true;
    } else if (!emailPattern.test(email)) {
        showError("email", "Enter a valid email address.");
        hasError = true;
    }

    // Validate Subject
    if (subject === "") {
        showError("subject", "Subject is required.");
        hasError = true;
    } else if (!subjectPattern.test(subject)) {
        showError("subject", "Subject contains invalid characters.");
        hasError = true;
    }

    // Validate Message
    if (message === "") {
        showError("message", "Message is required.");
        hasError = true;
    }

    // If no errors, alert success (In a real form, you'd submit here)
    if (!hasError) {
        alert("Form submitted successfully!");
        form.reset(); // Reset the form for new input
    }
};

// Function to display an error message next to the field
function showError(fieldId, message) {
    var field = document.getElementById(fieldId);

    // Create the error message element
    var errorMessage = document.createElement("span");
    errorMessage.classList.add("error");
    errorMessage.textContent = message;

    // Insert the error message directly after the field
    field.insertAdjacentElement("afterend", errorMessage);
}

// Function to reset the error message for a specific field
function resetError(fieldId) {
    var field = document.getElementById(fieldId);

    // Remove the existing error message for this field (if any)
    var existingError = field.parentNode.querySelector(".error");
    if (existingError) {
        existingError.remove(); // Remove the error message
    }
}