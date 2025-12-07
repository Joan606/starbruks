

// scripts.js
const copoPrincipal = document.getElementById("copo-principal");
const heroFundo = document.getElementById("hero-fundo");
const thumbs = document.querySelectorAll(".hero-copinhos .thumb");

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    const novaImg = thumb.getAttribute("data-img");
    const novaCor = thumb.getAttribute("data-color");

    copoPrincipal.src = novaImg;
    heroFundo.style.background = novaCor;

    thumbs.forEach((t) => t.classList.remove("ativo"));
    thumb.classList.add("ativo");
  });
});


thumbs.forEach(thumb => {
  thumb.addEventListener("click", () => {
    copo.classList.add("trocando");
    
    setTimeout(() => {
      copo.src = thumb.getAttribute("data-img");
      hero.classList.add("loading");
      copo.classList.remove("trocando");
    }, 300);
  });
});
