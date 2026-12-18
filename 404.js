// Mostra no "terminal" o endereço que a pessoa tentou abrir.
// textContent (e não innerHTML) para que nada digitado na URL vire código na página.
const caminho = document.getElementById("caminho");
let endereco = location.pathname;
try {
  endereco = decodeURIComponent(endereco);
} catch (e) {
  // endereço com caracteres inválidos: mostra como veio
}
if (endereco.length > 60) endereco = endereco.slice(0, 57) + "...";
caminho.textContent = endereco;
