const bar = document.querySelector("#bars");
const navbar = document.querySelector("nav");
bar.addEventListener("click", (e) => {
  navbar.classList.toggle("active");
});
