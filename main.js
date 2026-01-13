// Entrada de dados
let nome = prompt("Digite o nome do herói:");
let xp = Number(prompt("Digite a quantidade de XP do herói:"));

let nivel;

if (
  nome === null ||
  nome.trim() === "" ||
  nome.length < 2 ||
  isNaN(xp) ||
  xp < 0
) {
  alert("Por favor, insira valores válidos para seu héroi.");
  window.location.reload();
} else {
  // Estrutura de decisão
  if (xp < 1000) {
    nivel = "Ferro";
    arma = "Espada de Madeira";
  } else if (xp <= 2000) {
    nivel = "Bronze";
    arma = "Espada de Pedra";
  } else if (xp <= 5000) {
    nivel = "Prata";
    arma = "Espada de Aço";
  } else if (xp <= 7000) {
    nivel = "Ouro";
    arma = "Espada Lendária";
  } else if (xp <= 8000) {
    nivel = "Platina";
    arma = "Espada Mítica";
  } else if (xp <= 9000) {
    nivel = "Ascendente";
    arma = "Adagas Divinas";
  } else if (xp <= 10000) {
    nivel = "Imortal";
    arma = "Joia imortal da Luz";
  } else {
    nivel = "Radiante";
    arma = "Cetro dos Deuses";
  }

  // Saída
  alert(`O Herói de nome ${nome} está no nível ${nivel} e recebeu ${arma}`);
  confirm("Reiniciar o jogo?") ? window.location.reload() : alert("Obrigado por jogar!");
}
