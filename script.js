let paginas = document.querySelectorAll('.pagina');
let atual = 0;

const inicio = new Date("2024-11-20"); // MUDE A DATA AQUI

function abrirLivro() {
  document.getElementById("capa").style.display = "none";
  document.getElementById("livro").classList.remove("hidden");
  document.getElementById("musica").play();
  atualizarContador();
}

function mostrarPagina(i) {
  paginas.forEach(p => p.classList.remove("ativa"));
  paginas[i].classList.add("ativa");
}

function avancar() {
  if (atual < paginas.length - 1) {
    atual++;
    mostrarPagina(atual);
  }
}

function voltar() {
  if (atual > 0) {
    atual--;
    mostrarPagina(atual);
  }
}

function atualizarContador() {
  const agora = new Date();
  const diff = agora - inicio;
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("contador").innerText =
    `Juntos há ${dias} dias 💕`;
}