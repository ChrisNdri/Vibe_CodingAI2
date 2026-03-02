document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("toggleTheme");

    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        btn.textContent = document.body.classList.contains("dark")
            ? "☀️ Mode clair"
            : "🌙 Mode sombre";
    });
});