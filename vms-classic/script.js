// Vijaylakshmi Managed Services: classic version
// PLACEHOLDER: change this to the real business email address.
var CONTACT_EMAIL = "hello@example.com";

(function () {
  // Text size buttons, remembered between visits
  var root = document.documentElement;
  var buttons = document.querySelectorAll(".text-size button");
  function setSize(size) {
    root.classList.remove("size-large", "size-xlarge");
    if (size === "large") root.classList.add("size-large");
    if (size === "xlarge") root.classList.add("size-xlarge");
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-size") === size ? "true" : "false");
    });
    try { localStorage.setItem("vms-text-size", size); } catch (e) {}
  }
  var saved = "normal";
  try { saved = localStorage.getItem("vms-text-size") || "normal"; } catch (e) {}
  setSize(saved);
  buttons.forEach(function (b) {
    b.addEventListener("click", function () { setSize(b.getAttribute("data-size")); });
  });

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Year in footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Request a call form
  var form = document.getElementById("request-form");
  var message = document.getElementById("form-message");
  if (!form) return;

  function showError(input, text) {
    var field = input.closest(".field");
    field.classList.add("error");
    var existing = field.querySelector(".error-text");
    if (!existing) {
      existing = document.createElement("p");
      existing.className = "error-text";
      field.appendChild(existing);
    }
    existing.textContent = text;
  }
  function clearErrors() {
    form.querySelectorAll(".field.error").forEach(function (f) {
      f.classList.remove("error");
      var e = f.querySelector(".error-text");
      if (e) e.remove();
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();
    var name = form.elements.name;
    var phone = form.elements.phone;
    var ok = true;
    if (!name.value.trim()) { showError(name, "Please enter your name."); ok = false; }
    var digits = phone.value.replace(/\D/g, "");
    if (digits.length < 10) { showError(phone, "Please enter a phone number with at least 10 digits."); ok = false; }
    if (!ok) {
      message.textContent = "";
      form.querySelector(".field.error input").focus();
      return;
    }

    var body =
      "Name: " + name.value.trim() + "\n" +
      "Business: " + form.elements.business.value.trim() + "\n" +
      "Phone: " + phone.value.trim() + "\n" +
      "Best time to call: " + form.elements.time.value + "\n" +
      "How we can help: " + form.elements.help.value.trim();
    var link = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent("Call back request from " + name.value.trim()) +
      "&body=" + encodeURIComponent(body);

    message.textContent = "Thank you, " + name.value.trim() + ". Your email app will open with your details filled in. Please press Send, and we will call you back.";
    window.location.href = link;
  });
})();
