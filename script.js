const form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const firstName =
  document.getElementById("firstName").value;

  const lastName =
  document.getElementById("lastName").value;

  const email =
  document.getElementById("email").value;

  const phone =
  document.getElementById("phone").value;

  const college =
  document.getElementById("college").value;

  const department =
  document.getElementById("department").value;

  const city =
  document.getElementById("city").value;

  const password =
  document.getElementById("password").value;

  console.log("First Name :", firstName);
  console.log("Last Name :", lastName);
  console.log("Email :", email);
  console.log("Phone :", phone);
  console.log("College :", college);
  console.log("Department :", department);
  console.log("City :", city);
  console.log("Password :", password);

  document.getElementById("message").innerText =
  "Registration Successful";

  form.reset();

});