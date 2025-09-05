// Contact form submission (basic demo)

const form = document.getElementById("contactForm");

const msg = document.getElementById("msg");

form.addEventListener("submit", function(e) {

  e.preventDefault();

  // Demo success

  let isSuccess = true; // change to false to test error

  if (isSuccess) {

    msg.innerText = "✅ Message Sent Successfully!";

    msg.style.color = "green";

    form.reset();

  } else {

    msg.innerText = "❌ Message not sent. Try again.";

    msg.style.color = "red";

  }

  // Clear message after 3s

  setTimeout(() => {

    msg.innerText = "";

  }, 3000);

});