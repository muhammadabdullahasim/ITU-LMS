const navButtons = document.querySelectorAll(".nav-btn");
const views = document.querySelectorAll(".view");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const target = `${btn.dataset.view}-view`;
    views.forEach((view) => {
      view.classList.toggle("hidden", view.id !== target);
    });
  });
});

console.log("ITU LMS UI initialized");
