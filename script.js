
const filmes = [
  {
    nome: "A Origem (Inception)",
    diretor: "Christopher Nolan",
    avaliacao: 9.0,
    dataLancamento: "2010-07-16",
    duracao: 148,
    streaming: true,
    poster: "https://m.media-amazon.com/images/S/pv-target-images/3f122417c55feda5c465f701320892661bfea27c1dfcff81e7fb0641ba29171c.jpg"
  },

  {
    nome: "Interestelar",
    diretor: "Christopher Nolan",
    avaliacao: 9.1,
    dataLancamento: "2014-11-07",
    duracao: 169,
    streaming: true,
    poster: "https://a-static.mlcdn.com.br/1500x1500/poster-cartaz-interestelar-b-pop-arte-poster/poparteskins2/15938532782/5eb07c2eea7054cdd0b9ed6010db8899.jpeg"
  },
  {
    nome: "Parasita",
    diretor: "Bong Joon-ho",
    avaliacao: 8.6,
    dataLancamento: "2019-05-30",
    duracao: 132,
    streaming: true,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwNdHh3hVzVzruSlZ6TDVmm3OHq23cR5ALDg&s"
  },
  {
    nome: "Cidade de Deus",
    diretor: "Fernando Meirelles",
    avaliacao: 8.7,
    dataLancamento: "2002-08-30",
    duracao: 130,
    streaming: false,
    poster: "https://ih1.redbubble.net/image.4162947432.9118/flat,750x,075,f-pad,750x1000,f8f8f8.jpg"
  },
  {
    nome: "O Cavaleiro das Trevas",
    diretor: "Christopher Nolan",
    avaliacao: 9.0,
    dataLancamento: "2008-07-18",
    duracao: 152,
    streaming: true,
    poster: "https://br.web.img3.acsta.net/medias/nmedia/18/86/98/32/19870786.jpg"
  },
  {
    nome: "O Senhor dos Anéis: O Retorno do Rei",
    diretor: "Peter Jackson",
    avaliacao: 9.0,
    dataLancamento: "2003-12-17",
    duracao: 201,
    streaming: false,
    poster: "https://br.web.img2.acsta.net/medias/nmedia/18/92/91/47/20224867.jpg"
  },
  {
    nome: "A Viagem de Chihiro",
    diretor: "Hayao Miyazaki",
    avaliacao: 8.6,
    dataLancamento: "2001-07-20",
    duracao: 125,
    streaming: true,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0Hm2bnp6hN3SYtz4Z2ybm4ualz-7yAEuvwA&s"
  },
  {
    nome: "Whiplash",
    diretor: "Damien Chazelle",
    avaliacao: 8.5,
    dataLancamento: "2014-10-10",
    duracao: 106,
    streaming: false,
    poster: "https://upload.wikimedia.org/wikipedia/en/0/01/Whiplash_poster.jpg"
  },
  {
    nome: "Coco",
    diretor: "Lee Unkrich",
    avaliacao: 8.4,
    dataLancamento: "2017-11-22",
    duracao: 105,
    streaming: true,
    poster: "https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg"
  },
  {
    nome: "O Poderoso Chefão",
    diretor: "Francis Ford Coppola",
    avaliacao: 9.2,
    dataLancamento: "1972-03-24",
    duracao: 175,
    streaming: false,
    poster: "https://www.europanet.com.br/upload/id_produto/107___/107366g.jpg"
  }
];

// cadastro 
document.getElementById("filmeForm").addEventListener("submit", function (e) {
  e.preventDefault();
  try {
    const nome = get("nome").value.trim();
    const diretor = get("diretor").value.trim();
    const avaliacao = parseFloat(get("avaliacao").value);
    const dataLancamento = get("dataLancamento").value;
    const duracao = parseInt(get("duracao").value);
    const streaming = get("streaming").checked;
    const poster = get("poster").value.trim();

    if (!nome || !diretor || isNaN(avaliacao) || isNaN(duracao)) {
      throw new Error("Preencha todos os campos obrigatórios!");
    }
    if (avaliacao < 0 || avaliacao > 10) {
      throw new Error("A avaliação deve estar entre 0 e 10.");
    }

    filmes.push({ nome, diretor, avaliacao, dataLancamento, duracao, streaming, poster });
    mostrarFilmes();
    this.reset();
  } catch (err) {
    alert(err.message);
  }
});

//busca em tempo real 
get("pesquisa").addEventListener("input", (e) => {
  const termo = e.target.value.toLowerCase();
  mostrarFilmes(termo);
});

// renderização

function mostrarFilmes(filtroNome = "") {
  const lista = get("listaFilmes");
  lista.innerHTML = "";

  const dados = filmes.filter(f => f.nome.toLowerCase().includes(filtroNome));

  dados.forEach((filme, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${filme.poster}" alt="${filme.nome}">
      <div class="content">
        <h3>${filme.nome}</h3>
        <div class="meta">
          <span>🎬 Diretor: ${filme.diretor}</span>
          <span>⭐ Avaliação: ${filme.avaliacao}</span>
          <span>📅 Lançamento: ${filme.dataLancamento}</span>
          <span>⏱️ ${filme.duracao} min</span>
          <span class="badge">${filme.streaming ? "✅ Streaming" : "❌ Sem streaming"}</span>
        </div>
        <div class="actions">
          <button class="edit" onclick="editarFilme(${index})">Editar</button>
          <button class="del"  onclick="deletarFilme(${index})">Excluir</button>
        </div>
      </div>
    `;
    lista.appendChild(card);
  });
}

function deletarFilme(index) {
  filmes.splice(index, 1);
  mostrarFilmes(get("pesquisa").value.toLowerCase());
}

function editarFilme(index) {
  const f = filmes[index];
  get("nome").value = f.nome;
  get("diretor").value = f.diretor;
  get("avaliacao").value = f.avaliacao;
  get("dataLancamento").value = f.dataLancamento;
  get("duracao").value = f.duracao;
  get("streaming").checked = f.streaming;
  get("poster").value = f.poster;

  filmes.splice(index, 1);
  mostrarFilmes(get("pesquisa").value.toLowerCase());
}

// funções de alta ordem 
function filmesNotaMaiorQue6() {
  return filmes.filter(f => f.avaliacao > 6);
}
function nomesFilmesStreaming() {
  return filmes.filter(f => f.streaming).map(f => f.nome);
}
function menorDuracao(retornarNome = true) {
  if (filmes.length === 0) return null;
  const filme = filmes.reduce((min, a) => (a.duracao < min.duracao ? a : min), filmes[0]);
  return retornarNome ? filme.nome : filme;
}
function mediaAvaliacoes() {
  if (filmes.length === 0) return 0;
  return filmes.reduce((soma, f) => soma + f.avaliacao, 0) / filmes.length;
}

//  exibir resultados das funções
function mostrarFilmesNotaMaiorQue6() {
  const r = filmesNotaMaiorQue6().map(f => f.nome).join(", ") || "Nenhum encontrado";
  get("resultadoFuncoes").innerText = "🎬 Filmes com nota > 6: " + r;
}
function mostrarNomesFilmesStreaming() {
  const r = nomesFilmesStreaming().join(", ") || "Nenhum disponível em streaming";
  get("resultadoFuncoes").innerText = "📺 Filmes em streaming: " + r;
}
function mostrarMenorDuracao() {
  const r = menorDuracao(true);
  get("resultadoFuncoes").innerText = r ? "⏱️ Filme com menor duração: " + r : "⚠️ Nenhum filme cadastrado.";
}
function mostrarMediaAvaliacoes() {
  const r = mediaAvaliacoes();
  get("resultadoFuncoes").innerText = filmes.length ? "⭐ Média das avaliações: " + r.toFixed(2) : "⚠️ Nenhum filme cadastrado.";
}

// utilitário
function get(id) { return document.getElementById(id); }

mostrarFilmes();
