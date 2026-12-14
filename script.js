const astronaut = document.getElementById("astronaut");

astronaut.addEventListener("click", () => {
  const isActive = astronaut.classList.toggle("active");
  astronaut.setAttribute("aria-pressed", String(isActive));
});

// Add a short flash effect whenever a section link is used.
// The browser's native anchor navigation performs the smooth "teleport".
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (!target) return;

    target.classList.remove("teleporting");
    void target.offsetWidth; // restart the animation
    target.classList.add("teleporting");
  });
});
