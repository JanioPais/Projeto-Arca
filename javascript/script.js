function handleLogin(event) {
  event.preventDefault();

  const tipoDeConta = document.querySelector(
    'input[name="userType"]:checked',
  ).value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("password").value;

  if (!email || !senha) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  if (tipoDeConta === "pessoa") {
    window.location.href = "/pessoa/homepessoa.html";
  } else if (tipoDeConta === "ong") {
    window.location.href = "/ong/homeong.html";
  } else {
    alert("Tipo de usuário inválido.");
  }
}

function abrirModalAdocao(nomeAnimal) {
  document.getElementById("nomeAnimalNoModal").innerText = nomeAnimal;
  document.getElementById("modalAdocao").style.display = "flex";
}

function fecharModalAdocao() {
  document.getElementById("modalAdocao").style.display = "none";
}

function enviarPedidoAdocao(event) {
  event.preventDefault();
  alert(
    "Seu pedido de adoção foi enviado com sucesso! A ONG responsável entrará em contato em breve.",
  );
  fecharModalAdocao();
}

const listaCandidatosAdocao = [
  {
    nome: "Mariana Souza",
    idade: "28 anos",
    regiao: "Vila Velha - ES (Bairro Itapuã)",
    animal: "Pipoca (Cachorro)",
    residencia:
      "Apartamento espaçoso com telas de proteção nas janelas e varanda.",
    outrosPets:
      "Não possui nenhum bicho no momento, mas já teve um cão na infância.",
    tempo:
      "Cerca de 4 a 5 horas por dia. Trabalho em modelo híbrido (home office 3x por semana).",
    motivacao:
      "Me apaixonei pelo Pipoca na vitrine! Moro sozinha e busco um companheiro dócil e alegre para fazer parte da minha rotina e passear no calçadão.",
    acordo:
      "Sim, moro sozinha e sou totalmente responsável pelas despesas financeiras e veterinárias.",
  },
  {
    nome: "Carlos Eduardo Santos",
    idade: "34 anos",
    regiao: "Vitória - ES (Bairro Jardim da Penha)",
    animal: "Mingau (Gato)",
    residencia: "Casa totalmente telada, sem rotas de fuga para a rua.",
    outrosPets: "Sim, tenho uma gatinha castrada de 2 anos chamada Amora.",
    tempo:
      "Disponibilidade total à noite e aos finais de semana. Pela manhã deixo brinquedos interativos.",
    motivacao:
      "Acho que o Mingau faria uma companhia excelente para a Amora. Quero dar um lar seguro e amoroso para mais um gatinho resgatado.",
    acordo:
      "Sim, eu e minha esposa estamos totalmente alinhados e ansiosos com a chegada dele.",
  },
  {
    nome: "Amanda Rocha",
    idade: "22 anos",
    regiao: "Serra - ES (Bairro Laranjeiras)",
    animal: "Mel (Cachorro)",
    residencia: "Casa grande com quintal amplo, murado e portões bem fechados.",
    outrosPets: "Não possuo outros animais atualmente.",
    tempo:
      "Sempre terá alguém em casa, pois minha mãe é aposentada. Eu tenho tempo livre à tarde.",
    motivacao:
      "Vimos a história do resgate da Mel e ficamos muito comovidas. Queremos dar o carinho, espaço e estabilidade que ela tanto merece após o sofrimento.",
    acordo:
      "Sim, todos os 3 moradores da residência concordam e apoiam a adoção.",
  },
  {
    nome: "Ricardo Gomes Ribeiro",
    idade: "45 anos",
    regiao: "Cariacica - ES (Bairro Campo Grande)",
    animal: "Thor (Cachorro)",
    residencia: "Casa com área externa coberta e portão eletrônico seguro.",
    outrosPets: "Sim, um cachorro labrador de 5 anos muito sociável.",
    tempo:
      "Várias horas. Costumo caminhar todos os dias de manhã bem cedo e ao fim da tarde.",
    motivacao:
      "Busco um parceiro ativo que goste de brincar e gastar energia junto com o meu outro cão. O Thor parece ter o perfil perfeito.",
    acordo:
      "Sim, toda a família está ciente dos gastos com ração premium e consultas preventivas.",
  },
  {
    nome: "Beatriz Nunes",
    idade: "31 anos",
    regiao: "Guarapari - ES (Bairro Praia do Morro)",
    animal: "Luna (Gata)",
    residencia:
      "Apartamento no 4º andar, totalmente adaptado e com redes de proteção instaladas.",
    outrosPets: "Não tenho pets no momento.",
    tempo:
      "Trabalho em regime presencial, mas dedico todo o meu período matutino, noturno e fins de semana.",
    motivacao:
      "Sempre quis a calmaria e o afeto de um felino para alegrar o apartamento. Me encantei pelo olhar tranquilo da Luna no portal.",
    acordo:
      "Sim, moro com meu noivo e ambos planejamos essa adoção de forma muito consciente.",
  },
];

function carregarListaDePedidos() {
  const areaDePedidos = document.getElementById("areaPedidosAdocao");
  if (!areaDePedidos) return;

  areaDePedidos.innerHTML = "";

  listaCandidatosAdocao.forEach(function (candidato, indice) {
    areaDePedidos.innerHTML += `
      <div class="item-pedido-adocao">
        <div class="info-candidato">
          <h3>${candidato.nome}, ${candidato.idade}</h3>
          <p>📍 Localização: ${candidato.regiao}</p>
          <span class="etiqueta-animal-desejado">Interesse em adotar: ${candidato.animal}</span>
        </div>
        <div>
          <button class="botao-visualizar-pedido" onclick="abrirModalPedido(${indice})">Visualizar Formulário</button>
        </div>
      </div>`;
  });
}

function abrirModalPedido(indiceCandidato) {
  const candidato = listaCandidatosAdocao[indiceCandidato];

  document.getElementById("cabecalhoModalCandidato").innerHTML = `
    <strong>Candidato(a):</strong> ${candidato.nome} (${candidato.idade})<br>
    <strong>Região:</strong> ${candidato.regiao}<br>
    <strong>Pet escolhido:</strong> ${candidato.animal}`;

  document.getElementById("respostaResidencia").innerText =
    candidato.residencia;
  document.getElementById("respostaOutrosPets").innerText =
    candidato.outrosPets;
  document.getElementById("respostaTempo").innerText = candidato.tempo;
  document.getElementById("respostaMotivacao").innerText = candidato.motivacao;
  document.getElementById("respostaAcordo").innerText = candidato.acordo;

  document.getElementById("modalPedido").style.display = "flex";
}

function fecharModalPedido() {
  document.getElementById("modalPedido").style.display = "none";
}

function processarDecisaoCandidato(decisao) {
  if (decisao === "aprovado") {
    alert(
      "Formulário pré-aprovado! Entraremos em contato com o candidato para agendar a entrevista.",
    );
  } else {
    alert(
      "Pedido recusado. O candidato será notificado de forma cordial via e-mail.",
    );
  }
  fecharModalPedido();
}

function abrirModalDenuncia() {
  document.getElementById("modalDenuncia").style.display = "flex";
}

function fecharModalDenuncia() {
  document.getElementById("modalDenuncia").style.display = "none";
}

function marcarDenunciaComoAtendida() {
  alert("Status atualizado!");
  fecharModalDenuncia();
}

function trocarAba(tipo, botao, posicao) {
  document.querySelectorAll(".botao-aba").forEach(function (b) {
    b.classList.remove("ativo");
  });
  botao.classList.add("ativo");

  document.getElementById("indicadorAbaAtivo").style.transform =
    `translateX(${posicao}%)`;

  document.querySelectorAll(".secao-aba").forEach(function (s) {
    s.classList.remove("ativo");
  });
  document.getElementById("secao-" + tipo).classList.add("ativo");
}

function exibirNotificacao(mensagem, tipo) {
  let notificacao = document.getElementById("notificacaoFlutuante");
  if (!notificacao) {
    notificacao = document.createElement("div");
    notificacao.id = "notificacaoFlutuante";
    notificacao.className = "notificacao-flutuante";
    document.body.appendChild(notificacao);
  }

  notificacao.classList.remove("tipo-contato", "tipo-parceria", "visivel");
  notificacao.classList.add(tipo);
  notificacao.textContent = mensagem;

  setTimeout(function () {
    notificacao.classList.add("visivel");
  }, 10);

  setTimeout(function () {
    notificacao.classList.remove("visivel");
  }, 3000);
}

window.onclick = function (event) {
  const modalAdocao = document.getElementById("modalAdocao");
  if (modalAdocao && event.target === modalAdocao) fecharModalAdocao();

  const modalPedido = document.getElementById("modalPedido");
  if (modalPedido && event.target === modalPedido) fecharModalPedido();

  const modalDenuncia = document.getElementById("modalDenuncia");
  if (modalDenuncia && event.target === modalDenuncia) fecharModalDenuncia();
};

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("areaPedidosAdocao")) {
    carregarListaDePedidos();
  }
});
