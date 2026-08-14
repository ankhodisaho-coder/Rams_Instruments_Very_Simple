// Simple enquiry form
var form = document.getElementById("enquiryForm");
var message = document.getElementById("messageSent");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        message.innerHTML = "Thank you. Your enquiry has been sent.";
        form.reset();
    });
}
