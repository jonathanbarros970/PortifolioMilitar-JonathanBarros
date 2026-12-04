// ===== Lista de artigos (dados) =====
const artigos = [
  {
    titulo: "As Batalhas dos Guararapes",
    categoria: "historia",
    resumo: "Dois confrontos (1648 e 1649) em Pernambuco contra as forças holandesas.",
    extra: "A vitória nessas batalhas é considerada importante para a expulsão dos holandeses do Nordeste e costuma ser citada como marco de origem do Exército Brasileiro."
  },
  {
    titulo: "A Força Expedicionária Brasileira",
    categoria: "historia",
    resumo: "A participação do Brasil na Segunda Guerra Mundial, na campanha da Itália.",
    extra: "Os soldados brasileiros chegaram à Itália em 1944 e ficaram conhecidos, entre outras ações, pela tomada de Monte Castello em 1945."
  },
  {
    titulo: "A Guerra do Paraguai",
    categoria: "historia",
    resumo: "O maior conflito armado da América do Sul, entre 1864 e 1870.",
    extra: "A guerra envolveu a Tríplice Aliança (Brasil, Argentina e Uruguai) contra o Paraguai e deixou marcas profundas na região."
  },
  {
    titulo: "A Arte da Guerra",
    categoria: "estrategia",
    resumo: "Um clássico chinês sobre estratégia atribuído a Sun Tzu.",
    extra: "O livro defende ideias como conhecer bem o terreno e o adversário e, sempre que possível, vencer sem precisar lutar."
  },
  {
    titulo: "Logística Militar",
    categoria: "estrategia",
    resumo: "Por que transportar suprimentos é tão importante quanto lutar.",
    extra: "Alimentos, combustível, munição e atendimento médico precisam chegar ao lugar certo e na hora certa. Sem logística, nenhuma operação se sustenta."
  },
  {
    titulo: "Defesa Cibernética",
    categoria: "tecnologia",
    resumo: "Como as forças armadas protegem sistemas e redes contra ataques digitais.",
    extra: "Hoje comunicações, radares e sistemas de comando dependem de computadores, então proteger essas redes virou parte da estratégia de defesa."
  },
  {
    titulo: "Drones na Guerra Moderna",
    categoria: "tecnologia",
    resumo: "O uso de veículos aéreos não tripulados em vigilância e operações.",
    extra: "Os drones permitem observar grandes áreas sem expor pilotos, e por isso mudaram a forma de coletar informações no campo de batalha."
  },
  {
    titulo: "A Guerra Fria",
    categoria: "historia",
    resumo: "A disputa entre Estados Unidos e União Soviética entre 1947 e 1991.",
    extra: "Apesar de não haver um confronto direto entre as duas potências, houve corrida armamentista, espionagem e guerras indiretas em vários países."
  }
];

// ===== Elementos da página =====
const listaArtigos = document.getElementById("lista-artigos");
const campoBusca = document.getElementById("busca");
const botoesFiltro = document.querySelectorAll(".filtro");
const contador = document.getElementById("contador");
const nomesCategoria = {
  historia: "História",
  estrategia: "Estratégia",
  tecnologia: "Tecnologia"
};

let categoriaAtual = "todos";

// ===== Mostrar os artigos na tela =====
function mostrarArtigos() {
  if (!listaArtigos) return;

  const texto = campoBusca ? campoBusca.value.toLowerCase().trim() : "";

  const filtrados = artigos.filter(function (artigo) {
    const categoriaOk = categoriaAtual === "todos" || artigo.categoria === categoriaAtual;
    const buscaOk = artigo.titulo.toLowerCase().includes(texto) ||
                    artigo.resumo.toLowerCase().includes(texto);
    return categoriaOk && buscaOk;
  });

  listaArtigos.innerHTML = "";

  if (filtrados.length === 0) {
    listaArtigos.innerHTML = '<p class="vazio">Nenhum artigo encontrado. Tente outra busca.</p>';
  }

  filtrados.forEach(function (artigo) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      '<span class="categoria">' + nomesCategoria[artigo.categoria] + "</span>" +
      "<h3>" + artigo.titulo + "</h3>" +
      "<p>" + artigo.resumo + "</p>" +
      '<p class="extra">' + artigo.extra + "</p>" +
      '<button class="btn-ler">Ler mais</button>';

    const botao = card.querySelector(".btn-ler");
    const extra = card.querySelector(".extra");

    botao.addEventListener("click", function () {
      extra.classList.toggle("aberto");
      botao.textContent = extra.classList.contains("aberto") ? "Ler menos" : "Ler mais";
    });

    listaArtigos.appendChild(card);
  });

  if (contador) {
    contador.textContent = "Mostrando " + filtrados.length + " de " + artigos.length + " artigos";
  }
}

// ===== Eventos dos filtros e da busca =====
botoesFiltro.forEach(function (botao) {
  botao.addEventListener("click", function () {
    botoesFiltro.forEach(function (b) { b.classList.remove("ativo"); });
    botao.classList.add("ativo");
    categoriaAtual = botao.dataset.categoria;
    mostrarArtigos();
  });
});

if (campoBusca) {
  campoBusca.addEventListener("input", mostrarArtigos);
}

// ===== Menu do celular =====
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

if (btnMenu && menu) {
  btnMenu.addEventListener("click", function () {
    menu.classList.toggle("aberto");
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("aberto");
    });
  });
}

// ===== Validação do formulário =====
const form = document.getElementById("form-contato");

function mostrarErro(campo, mensagem) {
  document.getElementById("erro-" + campo).textContent = mensagem;
  document.getElementById(campo).classList.add("invalido");
}

function limparErro(campo) {
  document.getElementById("erro-" + campo).textContent = "";
  document.getElementById(campo).classList.remove("invalido");
}

if (form) {
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const sucesso = document.getElementById("sucesso");
    let valido = true;

    sucesso.textContent = "";
    ["nome", "email", "mensagem"].forEach(limparErro);

    if (nome.length < 3) {
      mostrarErro("nome", "Digite seu nome (mínimo 3 letras).");
      valido = false;
    }

    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!padraoEmail.test(email)) {
      mostrarErro("email", "Digite um e-mail válido.");
      valido = false;
    }

    if (mensagem.length < 10) {
      mostrarErro("mensagem", "A mensagem precisa ter pelo menos 10 caracteres.");
      valido = false;
    }

    if (valido) {
      sucesso.textContent = "Obrigado, " + nome + "! Sua mensagem foi enviada.";
      form.reset();
    }
  });
}

// ===== Ano no rodapé =====
const ano = document.getElementById("ano");
if (ano) {
  ano.textContent = new Date().getFullYear();
}

// ===== Início =====
mostrarArtigos();
