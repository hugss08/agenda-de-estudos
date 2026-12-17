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

let proximoId = 4;

let idParaExcluir = null;

const listaAtividades = document.querySelector("#listaAtividades");

const formAtividade = document.querySelector("#formAtividade");
const inputDisciplina = document.querySelector("#inputDisciplina");
const inputAtividade = document.querySelector("#inputAtividade");
const inputData = document.querySelector("#inputData");
const selectPrioridade = document.querySelector("#selectPrioridade");
const alertaSucesso = document.querySelector("#alertaSucesso");

const nomeExcluir = document.querySelector("#nomeExcluir");
const btnConfirmarExclusao = document.querySelector("#btnConfirmarExclusao");

const inputBusca = document.querySelector("#inputBusca");
const filtroPrioridade = document.querySelector("#filtroPrioridade");
const mensagemVazia = document.querySelector("#mensagemVazia");
const contadorTotal = document.querySelector("#contadorTotal");
const contadorPendentes = document.querySelector("#contadorPendentes");
const contadorConcluidas = document.querySelector("#contadorConcluidas");
const barraProgresso = document.querySelector("#barraProgresso");
const textoProgresso = document.querySelector("#textoProgresso");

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
  if (item.concluida) {
    card.classList.add("concluida");
  }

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

  if (item.concluida) {
    const status = document.createElement("span");
    status.className = "badge text-bg-success ms-1";
    status.textContent = "Concluída";
    textos.appendChild(status);
  }

  const rodape = document.createElement("div");
  rodape.className = "card-footer bg-transparent d-flex gap-2";

  const btnConcluir = document.createElement("button");
  btnConcluir.type = "button";
  if (item.concluida) {
    btnConcluir.className = "btn btn-outline-light btn-sm";
    btnConcluir.textContent = "Desfazer";
  } else {
    btnConcluir.className = "btn btn-success btn-sm";
    btnConcluir.textContent = "Concluir";
  }
  btnConcluir.addEventListener("click", function () {
    concluirAtividade(item.id);
  });

  const btnExcluir = document.createElement("button");
  btnExcluir.type = "button";
  btnExcluir.className = "btn btn-outline-danger btn-sm";
  btnExcluir.textContent = "Excluir";
  btnExcluir.setAttribute("data-bs-toggle", "modal");
  btnExcluir.setAttribute("data-bs-target", "#modalExcluir");
  btnExcluir.addEventListener("click", function () {
    prepararExclusao(item);
  });

  rodape.appendChild(btnConcluir);
  rodape.appendChild(btnExcluir);

  corpo.appendChild(caixaData);
  corpo.appendChild(textos);
  card.appendChild(corpo);
  card.appendChild(rodape);
  coluna.appendChild(card);
  return coluna;
}

function mostrarAtividades() {
  listaAtividades.innerHTML = "";

  const textoBusca = inputBusca.value.trim().toLowerCase();
  const prioridadeEscolhida = filtroPrioridade.value;

  const atividadesFiltradas = atividades.filter(function (item) {
    const textoDoItem = (item.disciplina + " " + item.atividade).toLowerCase();
    const passouNaBusca = textoDoItem.includes(textoBusca);
    const passouNoFiltro = prioridadeEscolhida === "Todas" || item.prioridade === prioridadeEscolhida;
    return passouNaBusca && passouNoFiltro;
  });

  if (atividadesFiltradas.length === 0) {
    mensagemVazia.classList.remove("d-none");
  } else {
    mensagemVazia.classList.add("d-none");
  }

  atividadesFiltradas.forEach(function (item) {
    listaAtividades.appendChild(criarCard(item));
  });

  atualizarContadores();
}

function atualizarContadores() {
  let concluidas = 0;
  atividades.forEach(function (item) {
    if (item.concluida) {
      concluidas++;
    }
  });

  contadorTotal.textContent = atividades.length;
  contadorConcluidas.textContent = concluidas;
  contadorPendentes.textContent = atividades.length - concluidas;

  let porcentagem = 0;
  if (atividades.length > 0) {
    porcentagem = Math.round((concluidas / atividades.length) * 100);
  }
  barraProgresso.style.width = porcentagem + "%";
  textoProgresso.textContent = porcentagem + "%";
}

function mostrarErro(campo, idDoErro, mensagem) {
  campo.classList.add("is-invalid");
  document.querySelector(idDoErro).textContent = mensagem;
}

function limparErros() {
  inputDisciplina.classList.remove("is-invalid");
  inputAtividade.classList.remove("is-invalid");
  inputData.classList.remove("is-invalid");
  selectPrioridade.classList.remove("is-invalid");

  document.querySelector("#erroDisciplina").textContent = "";
  document.querySelector("#erroAtividade").textContent = "";
  document.querySelector("#erroData").textContent = "";
  document.querySelector("#erroPrioridade").textContent = "";
}

function validarTexto(campo, idDoErro, nomeDoCampo) {
  const valor = campo.value.trim();

  if (valor === "") {
    mostrarErro(campo, idDoErro, "Preencha o campo " + nomeDoCampo + ".");
    return false;
  }
  if (valor.length < 3) {
    mostrarErro(campo, idDoErro, "O campo " + nomeDoCampo + " precisa ter pelo menos 3 caracteres.");
    return false;
  }
  return true;
}

function validarFormulario() {
  limparErros();
  let valido = true;

  if (!validarTexto(inputDisciplina, "#erroDisciplina", "Disciplina")) {
    valido = false;
  }
  if (!validarTexto(inputAtividade, "#erroAtividade", "Atividade")) {
    valido = false;
  }
  if (inputData.value === "") {
    mostrarErro(inputData, "#erroData", "Escolha a data de entrega.");
    valido = false;
  }
  if (selectPrioridade.value === "") {
    mostrarErro(selectPrioridade, "#erroPrioridade", "Escolha a prioridade.");
    valido = false;
  }

  return valido;
}

let tempoDoAlerta;

function mostrarAlerta(mensagem) {
  alertaSucesso.textContent = mensagem;
  alertaSucesso.classList.remove("d-none");

  clearTimeout(tempoDoAlerta);
  tempoDoAlerta = setTimeout(esconderAlerta, 4000);
}

function esconderAlerta() {
  alertaSucesso.classList.add("d-none");
}

function cadastrarAtividade(evento) {
  evento.preventDefault();
  esconderAlerta();

  if (!validarFormulario()) {
    return;
  }

  const novaAtividade = {
    id: proximoId,
    disciplina: inputDisciplina.value.trim(),
    atividade: inputAtividade.value.trim(),
    data: inputData.value,
    prioridade: selectPrioridade.value,
    concluida: false
  };

  atividades.push(novaAtividade);
  proximoId++;

  formAtividade.reset();
  mostrarAlerta("Atividade \"" + novaAtividade.atividade + "\" cadastrada com sucesso!");
  mostrarAtividades();
}

function concluirAtividade(id) {
  const item = atividades.find(function (atividade) {
    return atividade.id === id;
  });
  item.concluida = !item.concluida;
  mostrarAtividades();
}

function prepararExclusao(item) {
  idParaExcluir = item.id;
  nomeExcluir.textContent = item.atividade;
}

function excluirAtividade() {
  atividades = atividades.filter(function (atividade) {
    return atividade.id !== idParaExcluir;
  });
  idParaExcluir = null;
  mostrarAtividades();
}

formAtividade.addEventListener("submit", cadastrarAtividade);
btnConfirmarExclusao.addEventListener("click", excluirAtividade);
inputBusca.addEventListener("input", mostrarAtividades);
filtroPrioridade.addEventListener("change", mostrarAtividades);

mostrarAtividades();