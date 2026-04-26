document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  contactSubmit();
});

function contactSubmit() {
  Swal.fire({
    position: "center",
    icon: "success",
    title: "Thank you for contacting us!",
    showConfirmButton: false,
    timer: 2000,
  });
  document.getElementById("username").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}

document.getElementById("feedbackForm").addEventListener("submit", function (e) {
  e.preventDefault();
  feedbackSubmit();
});

function feedbackSubmit() {
  // Retrieve form inputs
  var username = document.getElementById("username").value;
  var email = document.getElementById("email").value;
  var phoneNumber = document.getElementById("phonenumber").value;
  var yesChecked = document.getElementById("yes").checked;
  var noChecked = document.getElementById("no").checked;

  // Check if any required field is empty
  if (username === "" || email === "" || phoneNumber === "" || (!yesChecked && !noChecked)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please fill in all required fields.!",
    });
    return;
  }

  // Perform SweetAlert
  Swal.fire({
    position: "center",
    icon: "success",
    title: "Thanks for your feedback! We will respond to you soon.",
    showConfirmButton: false,
    timer: 2000,
  });

  // Clear form inputs
  document.getElementById("username").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phonenumber").value = "";
  document.getElementById("yes").checked = false;
  document.getElementById("no").checked = false;
}


document.getElementById("flightform").addEventListener("submit", function (e) {
  e.preventDefault();
  flightSubmit();
});
function flightSubmit() {
  Swal.fire({
    position: "center",
    icon: "success",
    title: "Thanks For The Booking Happy Journey!",
    showConfirmButton: false,
    timer: 2000,
  });
  document.getElementById("username").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phonenumber").value = "";
  document.getElementById("yes").value = "";
  document.getElementById("no").value = "";
  document.getElementById("message").value = "";
}


