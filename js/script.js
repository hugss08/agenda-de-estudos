let atividades = [
  {
    id: 1,
    disciplina: "Desenvolvimento Front-End II",
    atividade: "Trabalho da Agenda de Estudos",
    data: "2026-12-17",
    prioridade: "Alta",
    concluida: false
  },
  {
    id: 2,
    disciplina: "Estrutura de Dados",
    atividade: "Lista de exercícios de pilha e fila",
    data: "2026-12-18",
    prioridade: "Média",
    concluida: false
  },
  {
    id: 3,
    disciplina: "Estatística",
    atividade: "Revisar os gráficos da pesquisa",
    data: "2026-12-22",
    prioridade: "Baixa",
    concluida: false
  }
];

const listaAtividades = document.querySelector("#listaAtividades");

function formatarData(data) {
  const partes = data.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function nomeDoMes(data) {
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const numeroDoMes = Number(data.split("-")[1]);
  return meses[numeroDoMes - 1];
}

function corDaPrioridade(prioridade) {
  if (prioridade === "Alta") {
    return "text-bg-danger";
  } else if (prioridade === "Média") {
    return "text-bg-warning";
  } else {
    return "badge-baixa";
  }
}

function faixaDaPrioridade(prioridade) {
  if (prioridade === "Alta") {
    return "prioridade-alta";
  } else if (prioridade === "Média") {
    return "prioridade-media";
  } else {
    return "prioridade-baixa";
  }
}

function criarCard(item) {
  const coluna = document.createElement("div");
  coluna.className = "col-12 col-md-6";

  const card = document.createElement("div");
  card.className = "card atividade h-100 " + faixaDaPrioridade(item.prioridade);

  const corpo = document.createElement("div");
  corpo.className = "card-body d-flex gap-3";

  const caixaData = document.createElement("div");
  caixaData.className = "caixa-data";

  const dia = document.createElement("span");
  dia.className = "dia";
  dia.textContent = item.data.split("-")[2];

  const mes = document.createElement("span");
  mes.className = "mes";
  mes.textContent = nomeDoMes(item.data);

  caixaData.appendChild(dia);
  caixaData.appendChild(mes);

  const textos = document.createElement("div");
  textos.className = "flex-grow-1";
  textos.style.minWidth = "0";

  const disciplina = document.createElement("p");
  disciplina.className = "disciplina text-body-secondary mb-1";
  disciplina.textContent = item.disciplina;

  const titulo = document.createElement("h3");
  titulo.className = "card-title h6 fw-semibold mb-1";
  titulo.textContent = item.atividade;

  const data = document.createElement("p");
  data.className = "small text-body-secondary mb-2";
  data.textContent = "Entrega: " + formatarData(item.data);

  const prioridade = document.createElement("span");
  prioridade.className = "badge " + corDaPrioridade(item.prioridade);
  prioridade.textContent = "Prioridade " + item.prioridade;

  textos.appendChild(disciplina);
  textos.appendChild(titulo);
  textos.appendChild(data);
  textos.appendChild(prioridade);

  corpo.appendChild(caixaData);
  corpo.appendChild(textos);
  card.appendChild(corpo);
  coluna.appendChild(card);
  return coluna;
}

function mostrarAtividades() {
  listaAtividades.innerHTML = "";

  atividades.forEach(function (item) {
    listaAtividades.appendChild(criarCard(item));
  });
}

mostrarAtividades();