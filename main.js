document.querySelectorAll(".box-tittle").forEach((n) => {
  n.addEventListener("click", () => {
    n.parentElement.classList.toggle("active");
  });
});
