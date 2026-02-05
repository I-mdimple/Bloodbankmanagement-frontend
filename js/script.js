// LOGIN PAGE
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Login successful (Frontend Demo)");
    window.location.href = "dashboard.html";
  });
}

// DONOR FORM
const donorForm = document.getElementById("donorForm");
if (donorForm) {
  donorForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Donor added successfully (UI Demo)");
    donorForm.reset();
  });
}

// REQUEST FORM
const requestForm = document.getElementById("requestForm");
if (requestForm) {
  requestForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Blood request submitted (UI Demo)");
    requestForm.reset();
  });
}

function deleteRow(button) {
  if (confirm("Are you sure you want to delete this record?")) {
    const row = button.parentElement.parentElement;
    row.remove();
  }
}

