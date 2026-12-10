const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("themeicon");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-bs-theme", savedTheme);
}

function updateThemeButton() {
    const isDark = root.getAttribute("data-bs-theme") === "dark";
    themeIcon.classList.toggle("fa-moon", !isDark);
    themeIcon.classList.toggle("fa-sun", isDark);
    const label = isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
}

updateThemeButton();

// Pindahkan sorotan biru ke menu sidebar yang dipilih.
const sidebarLinks = document.querySelectorAll(".sidebar-nav .nav-link");
sidebarLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        sidebarLinks.forEach((item) => {
            item.classList.remove("active");
            item.removeAttribute("aria-current");
        });
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    });
});

themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-bs-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    updateThemeButton();
});
