// Vijaylakshmi Managed Services: modern version
// PLACEHOLDER: change this to the real business email address.
const CONTACT_EMAIL = "hello@example.com";

// Sticky nav background
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const burger = document.getElementById("burger");
const links = document.getElementById("nav-links");
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.15 }
  );
  revealEls.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + "ms"; io.observe(el); });
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// Count-up stats
const counters = document.querySelectorAll("[data-count]");
const runCount = (el) => {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const start = performance.now();
  const dur = 1200;
  const tick = (now) => {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window) {
  const co = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); }
  }), { threshold: 0.6 });
  counters.forEach((c) => co.observe(c));
} else {
  counters.forEach((c) => { c.textContent = c.dataset.count; });
}

// Monthly / yearly pricing toggle
document.querySelectorAll(".bill-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.bill;
    document.querySelectorAll(".bill-opt").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    document.querySelectorAll(".plan .num").forEach((n) => { n.textContent = n.dataset[mode]; });
    document.querySelectorAll(".plan-bill").forEach((p) => {
      p.textContent = mode === "yearly" ? p.dataset.yearlyText : p.dataset.monthlyText;
    });
  });
});

// "Choose plan" buttons preselect the plan in the sign-up form
document.querySelectorAll("[data-plan]").forEach((a) => {
  a.addEventListener("click", () => {
    const radio = document.querySelector(`#plan-chips input[value="${a.dataset.plan}"]`);
    if (radio) radio.checked = true;
  });
});

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Hero quick form: carry the email down to the full sign-up form
const quick = document.getElementById("quick-form");
quick.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = quick.elements.email.value.trim();
  if (!emailOk(v)) {
    quick.classList.add("invalid");
    quick.elements.email.focus();
    return;
  }
  quick.classList.remove("invalid");
  document.getElementById("s-email").value = v;
  document.getElementById("signup").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("s-name").focus({ preventScroll: true }), 600);
});

// Full sign-up form
const form = document.getElementById("signup-form");
const msg = document.getElementById("form-msg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.querySelectorAll(".f.err").forEach((f) => f.classList.remove("err"));
  const name = form.elements.name;
  const email = form.elements.email;
  const bad = [];
  if (!name.value.trim()) bad.push(name);
  if (!emailOk(email.value.trim())) bad.push(email);
  if (bad.length) {
    bad.forEach((i) => i.closest(".f").classList.add("err"));
    msg.className = "form-msg bad";
    msg.textContent = "Add your name and a valid email to continue.";
    bad[0].focus();
    return;
  }
  const plan = (form.querySelector('input[name="plan"]:checked') || {}).value || "Not sure";
  const needs = [...form.querySelectorAll('input[name="needs"]:checked')].map((i) => i.value).join(", ") || "Not specified";
  const body = [
    `Name: ${name.value.trim()}`,
    `Business: ${form.elements.business.value.trim()}`,
    `Email: ${email.value.trim()}`,
    `WhatsApp: ${form.elements.phone.value.trim()}`,
    `Plan: ${plan}`,
    `Needs: ${needs}`,
  ].join("\n");
  msg.className = "form-msg ok";
  msg.textContent = `Nice, ${name.value.trim().split(" ")[0]}! Your email app is opening with your details. Hit send and we'll reply within one working day.`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("New consult request: " + plan)}&body=${encodeURIComponent(body)}`;
});
