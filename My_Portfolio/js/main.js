// Shared navigation, theme, footer year and small interactions.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
  }

  const themeButton = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  if (themeButton) themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem("portfolio-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
  });

  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

  const role = document.getElementById("typed-role");
  if (role) {
    const roles = ["Software Developer", "Java Learner", "Web Developer"];
    let index = 0;
    setInterval(() => { index = (index + 1) % roles.length; role.textContent = roles[index]; }, 2400);
  }

  const form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    window.location.href = `mailto:sundaramp126@gmail.com?subject=${subject}&body=${body}`;
  });
});
