/*localStorage.removeItem("token");
window.location.href = "index.html";*/

const logoutForm = document.getElementById("logout-form");
const feedback = document.getElementById("logout-feedback");

// ---------- Outils ----------
logoutForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    event.preventDefault();

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userName");

    feedback.textContent = "Déconnexion réussie. Redirection...";
    feedback.className = "feedback success";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
});