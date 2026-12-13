const form = document.querySelector("#checkout-form");

const rules = {
  name: {
    regex: /^[A-Za-z ]{3,}$/,
    message: "Enter your full name (letters only, at least 3)."
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Enter a valid email like name@example.com."
  },
  phone: {
    regex: /^03\d{9}$/,
    message: "Enter a valid phone number like 03001234567."
  },
  address: {
    regex: /^.{10,}$/,
    message: "Address must be at least 10 characters."
  }
};

function validateField(field) {
  const rule = rules[field.name];
  const error = document.querySelector("#" + field.name + "-error");

  if (rule.regex.test(field.value.trim())) {
    error.textContent = "";
    return true;
  }

  error.textContent = rule.message;
  return false;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let allValid = true;
  form.querySelectorAll("input").forEach(function (field) {
    if (!validateField(field)) {
      allValid = false;
    }
  });

  if (!allValid) return;

  const success = document.querySelector("#success");

  if (cart.length === 0) {
    success.textContent = "Your cart is empty.";
    return;
  }

  cart = [];
  saveCart();
  updateCartCount();
  form.reset();
  success.textContent = "Order placed! Thank you.";
});