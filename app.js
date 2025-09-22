let amigos = [];

function adicionarAmigo() {
  input = document.getElementById("amigo");
  nome = input.value.trim();

  if (nome === "") {
    alert("Digite um nome válido!");
    return;
  }

  amigos.push(nome);

  atualizarLista();

  input.value = "";
  input.focus();
}

function atualizarLista() {
  const lista = document.getElementById("listaAmigos");

  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    lista.innerHTML += `<li>${amigos[i]}</li>`;
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Todos os amigos já foram sorteados!");
    return;
  }

  indiceAleatorio = Math.floor(Math.random() * amigos.length);

  amigoSecreto = amigos.splice(indiceAleatorio, 1)[0];

  resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li> O amigo secreto sorteado foi: ${amigoSecreto}</li>`;

  atualizarLista();
}

function reiniciarAmigos() {
  amigos = [];

  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").innerHTML = "";

  input = document.getElementById("amigo");
  input.value = "";
  input.focus();
}

