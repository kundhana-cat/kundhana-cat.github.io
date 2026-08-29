// ===============================
// KUNDHANA CHEMBETI PORTFOLIO
// ===============================

console.log("Kundhana Chembeti Portfolio Loaded");


// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});