const btn = document.querySelector(".btn");
const main = document.querySelector("main h1");

btn.addEventListener("click", (Event) => {
  Event.preventDefault();

  main.classList.toggle("active");
  console.log("O botão foi clicado");
});