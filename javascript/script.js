function handleLogin(event) {
  event.preventDefault();

  const userType = document.querySelector(
    'input[name="userType"]:checked',
  ).value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  if (userType === "pessoa") {
    window.location.href = "/pessoa/homepessoa.html";
  } else if (userType === "ong") {
    window.location.href = "/ong/homeong.html";
  } else {
    alert("Tipo de usuário inválido.");
  }
}

function openAdoptionModal(nomeAnimal) {
  document.getElementById("modalAnimalNome").innerText = nomeAnimal;
  document.getElementById("adoptionModal").style.display = "flex";
}

function closeAdoptionModal() {
  document.getElementById("adoptionModal").style.display = "none";
}

function submitAdoption(event) {
  event.preventDefault();
  alert(
    "Seu pedido de adoção foi enviado com sucesso! A ONG responsável entrará em contato em breve.",
  );
  closeAdoptionModal();
}

function switchTab(type, btn, pos) {
  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("glider").style.transform = `translateX(${pos}%)`;
  document
    .querySelectorAll(".content-section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("section-" + type).classList.add("active");
}

const pedidosData = [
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

function carregarPedidos() {
  const container = document.getElementById("containerPedidos");
  if (!container) return;
  container.innerHTML = "";
  pedidosData.forEach((pedido, index) => {
    container.innerHTML += `
      <div class="pedido-item">
        <div class="pedido-info">
          <h3>${pedido.nome}, ${pedido.idade}</h3>
          <p>📍 Localização: ${pedido.regiao}</p>
          <span class="badge-animal">Interesse em adotar: ${pedido.animal}</span>
        </div>
        <div>
          <button class="btn-ver-pedido" onclick="openPedidoModal(${index})">Visualizar Formulário</button>
        </div>
      </div>`;
  });
}

function openPedidoModal(index) {
  const dados = pedidosData[index];
  document.getElementById("modalCandidatoInfo").innerHTML = `
    <strong>Candidato(a):</strong> ${dados.nome} (${dados.idade})<br>
    <strong>Região:</strong> ${dados.regiao}<br>
    <strong>Pet escolhido:</strong> ${dados.animal}`;
  document.getElementById("respResidencia").innerText = dados.residencia;
  document.getElementById("respOutrosPets").innerText = dados.outrosPets;
  document.getElementById("respTempo").innerText = dados.tempo;
  document.getElementById("respMotivacao").innerText = dados.motivacao;
  document.getElementById("respAcordo").innerText = dados.acordo;
  document.getElementById("pedidoModal").style.display = "flex";
}

function closePedidoModal() {
  document.getElementById("pedidoModal").style.display = "none";
}

function processarForm(status) {
  if (status === "aprovado") {
    alert(
      "Formulário pré-aprovado! Entraremos em contato com o candidato para agendar a entrevista.",
    );
  } else {
    alert(
      "Pedido recusado. O candidato será notificado de forma cordial via e-mail.",
    );
  }
  closePedidoModal();
}

function openDenunciaModal() {
  document.getElementById("denunciaModal").style.display = "flex";
}

function closeDenunciaModal() {
  document.getElementById("denunciaModal").style.display = "none";
}

function atenderDenuncia() {
  alert("Status atualizado!");
  closeDenunciaModal();
}

window.onclick = function (event) {
  const adoptionModal = document.getElementById("adoptionModal");
  if (adoptionModal && event.target === adoptionModal) closeAdoptionModal();

  const pedidoModal = document.getElementById("pedidoModal");
  if (pedidoModal && event.target === pedidoModal) closePedidoModal();

  const denunciaModal = document.getElementById("denunciaModal");
  if (denunciaModal && event.target === denunciaModal) closeDenunciaModal();
};

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("containerPedidos")) {
    carregarPedidos();
  }
});
