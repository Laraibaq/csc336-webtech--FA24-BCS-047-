const emailInput = document.querySelector("#email");
const message = document.querySelector("#message");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

emailInput.addEventListener("input", function () {
  const value = emailInput.value.trim();

  if (value === "") {
    message.textContent = "";
    message.className = "message";
    return;
  }

  if (emailPattern.test(value)) {
    message.textContent = "✓ Valid email";
    message.className = "message valid";
  } else {
    message.textContent = "Enter a valid email like name@example.com";
    message.className = "message invalid";
  }
});

document.querySelector("#email-form").addEventListener("submit", function (event) {
  event.preventDefault();
});