/* =============================================
   CASA DO SABÃO — script.js
   Para editar produtos/preços: mexa só em CATALOGO.
   Mais vendidos: vêm sozinhos da planilha (ranking dos últimos 30 dias).
   A lista MAIS_VENDIDOS abaixo é só a reserva, se a planilha não responder.
   Descrições dos produtos: arquivo descricoes.js
   Oferta do mês: troque o arquivo imagens/oferta-do-mes.jpg
   Fotos: imagens/produtos/<nome>-<marca>.jpg  (ex.: agua-sanitaria-attivo.jpg)
   ============================================= */

// ── PLANILHA DE CONTROLE DE VENDAS ──
const URL_PLANILHA =
  "https://script.google.com/macros/s/AKfycbwoNIGEYOJgeIBnsgsVCnmAubmrcSqIgtOLGxqlqKv-jmV9eaEvujdWmMc2wC6zXO3G/exec";

// ── VENDEDORES (link: seusite.com/?vendedor=ID) ──
const NUMERO_CENTRAL = "5549991782851"; // todos os pedidos caem aqui
const VENDEDORES = {
  loja: { nome: "Casa do Sabão (Loja)", whatsapp: NUMERO_CENTRAL },
  arthur: { nome: "Arthur", whatsapp: NUMERO_CENTRAL },
  gisele: { nome: "Gisele", whatsapp: NUMERO_CENTRAL },
  thais: { nome: "Thais", whatsapp: NUMERO_CENTRAL },
  jacione_rodrigues: { nome: "Jacione Rodrigues", whatsapp: NUMERO_CENTRAL },
  luiara: { nome: "Luiara", whatsapp: NUMERO_CENTRAL },
  diego_linhares: { nome: "Diego Linhares", whatsapp: NUMERO_CENTRAL },
  rafael_goetten: { nome: "Rafael Goetten", whatsapp: NUMERO_CENTRAL },
  // joao_costa: { nome: "João Costa", whatsapp: NUMERO_CENTRAL },
};

// ── MAIS VENDIDOS: RESERVA (formato "Nome|MARCA", igual ao CATALOGO) ──
// Usada só quando a planilha não responde ou ainda tem poucas vendas.
const QTD_DESTAQUES = 4;
const MAIS_VENDIDOS = [
  "Sabão Líquido|ATTIVO",
  "Percarbonato de Sódio|HEBROM",
  "Água Sanitária|SÃO PAULO",
  "Espuma Show Bicarbonato c/ Álcool|SÃO PAULO",
];

// ── CATÁLOGO ──
// Produto: [nome, volume, preço (null = indisponível), fragrâncias, conteúdo do kit]
const CATALOGO = [
  {
    id: "limpeza-geral",
    titulo: "🧹 Limpeza Geral",
    icone: "fa-spray-can",
    marcas: {
      ATTIVO: [
        ["Água Sanitária", "5 L", 13.9],
        ["Alvejante Clorado Perfumado", "5 L", 19.9],
        ["Detergente", "5 L", 29.9, "Limão, Neutro"],
        ["Detergente Gel", "5 L", 30.9],
        [
          "Limpador Perfumado",
          "5 L",
          23.9,
          "Eucalipto, Floral, Fresh Limão, Kaiak, Lavanda, Pinho, Talco",
        ],
        [
          "Limpador Perfumado com Álcool",
          "5 L",
          36.9,
          "Canela, Rosas, Violeta",
        ],
        ["Limpa Alumínio", "5 L", 39.9],
        ["Limpa Tudo Premium Maridão", "5 L", 39.9],
        ["Limpa Piso", "5 L", 39.9],
        ["Limpa Pedra", "5 L", 39.9],
        ["Limpa Porcelanato", "5 L", 34.9],
        ["Multiuso", "5 L", 29.9, "Floral"],
        ["Multiuso Desengraxante MAX-1000", "5 L", 29.9],
        ["Multiuso Plus", "5 L", 39.9],
        ["Multiuso Perox", "5 L", 34.9],
        ["Sabonete Líquido", "5 L", 39.9, "Erva Doce, Morango com Damasco"],
      ],
      HEBROM: [
        ["Água Sanitária", "5 L", 14.9],
        [
          "Álcool Perfumado",
          "5 L",
          35.9,
          "Capim e Limão, Cravo e Canela, Lavanda, Rosas",
        ],
        ["Detergente Lava-Louças", "5 L", 29.9, "Limão, Neutro"],
        ["Limpa Alumínio", "5 L", 37.9],
        [
          "Limpador Perfumado",
          "5 L",
          21.9,
          "Eucalipto, Floral, Kaiak, Marine, Pinho Sol",
        ],
        ["Multiuso Desengordurante", "5 L", 27.9],
        ["Sabonete Líquido", "5 L", 41.9, "Erva Doce, Pitanga, Tutti-Frutti"],
      ],
      "SÃO PAULO": [
        ["Água Sanitária", "5 L", 14.9],
        ["Água Sanitária Perfumada", "5 L", 17.9],
        ["Cera Líquida", "1 L", 25.9],
        [
          "Desinfetante",
          "5 L",
          23.9,
          "Eucalipto, Floral, Lavanda, Pinho Sol, Talco",
        ],
        ["Detergente", "5 L", 28.9, "Limão, Maçã, Neutro"],
        ["Espuma Show Bicarbonato c/ Álcool", "5 L", 36.9],
        ["Limpa Canil", "3 L", 29.9],
        ["Limpa Vidros", "5 L", 24.9],
        [
          "Limpador Perfumado",
          "5 L",
          22.9,
          "Dama da Noite, Fantasy, Flores do Campo, Kaiaque, Romance",
        ],
        [
          "Limpador Perfumado c/ Álcool",
          "5 L",
          39.9,
          "Ágata, Esmeralda, Fantasy",
        ],
        ["Multiuso", "5 L", 28.9],
        ["Piso Maxx", "5 L", 49.9],
        ["Sabonete Líquido", "5 L", 35.9, "Dove, Erva Doce, Morango"],
      ],
      // VAPT (desativado):
      // VAPT: [["Limpa Vidros","5 L",34.9],["Multiuso","5 L",34.9],["Sabonete Líquido","5 L",44.9,"Erva Doce"]],
    },
  },
  {
    id: "roupas",
    titulo: "👕 Roupas",
    icone: "fa-tshirt",
    marcas: {
      ATTIVO: [
        ["Alvejante sem Cloro MAX", "5 L", 27.9],
        ["Alvejante sem Cloro O²", "5 L", 27.9],
        ["Alvejante sem Cloro Branqueador", "5 L", 27.9],
        ["Alvejante Premium sem Cloro Gel", "5 L", 39.9],
        ["Amaciante", "5 L", 25.9, "Confortex, Ternura"],
        [
          "Amaciante Premium Concentrado",
          "5 L",
          39.9,
          "Premium, Rosas e Sedução",
        ],
        ["Percarbonato de Sódio", "1 Kg", 36.9],
        ["Sabão de Álcool em Barra", "Barra 330g", 8.9],
        [
          "Sabão Líquido",
          "5 L",
          39.9,
          "Álcool com Bicarbonato, Coco, Tradicional",
        ],
        ["Sabão Líquido Premium", "5 L", 43.9],
      ],
      HEBROM: [
        ["Amaciante", "5 L", 24.9, "Confort, Rosa de Saron, White Super"],
        ["Alvejante sem Cloro", "5 L", 29.9, "Tradicional, White Super"],
        ["Percarbonato de Sódio", "1 Kg", 37.9],
        [
          "Sabão Líquido Lava Roupas",
          "5 L",
          39.9,
          "Álcool, Coco, White Super, Tradicional",
        ],
      ],
      "SÃO PAULO": [
        ["Amaciante", "5 L", 24.9, "Aventura, Carinho, Floral, Soft"],
        ["Amaciante Concentrado", "2 L", 27.9, "Baby Clean, Soft"],
        ["Alvejante s/ Cloro", "5 L", 26.9],
        ["Sabão em Pó", "4 Kg", 41.9],
        ["Sabão Líquido", "5 L", 35.9, "Brisa de Verão, Coco, Confort"],
        ["Sabão Líquido Plus", "5 L", 43.9],
        ["Percarbonato de Sódio Kraft", "1 Kg", 36.9],
      ],
      // VAPT (desativado):
      // VAPT: [["Amaciante","5 L",29.9,"Downy"],["Alvejante sem Cloro","5 L",34.9],["Sabão Líquido","5 L",44.9,"Azul, Coco, Verde"]],
    },
  },
  {
    id: "industrial",
    titulo: "🏭 Limpeza Pesada & Industrial",
    icone: "fa-industry",
    marcas: {
      ATTIVO: [
        ["Cloro Ativo 6%", "5 L", 34.9],
        ["Cloro Ativo 12%", "5 L", 49.9],
        ["Detergente Clorado", "5 L", 36.9],
        ["Desincrustante Grill Plus", "5 L", 35.9],
        ["Detergente Ordenha Alcalino (Diário)", "5 L", 43.9],
        ["Detergente Ordenha Ácido (Semanal)", "5 L", 59.9],
        ["Limpa Tudo Amônia", "5 L", 39.9],
        ["Solupam", "5 L", 39.9],
      ],
      HEBROM: [
        ["Cloro Maximus", "5 L", 37.9],
        ["Detergente Alcalino Clorado", "5 L", 37.9],
        ["Detergente Amoniacal Concentrado", "5 L", 37.9],
        ["Solupam", "5 L", 37.9],
      ],
      "SÃO PAULO": [
        ["Cloro Ativo", "5 L", 27.9],
        ["Desengraxante", "5 L", 39.9],
        ["Detergente Alcalino Clorado", "5 L", 31.9],
        ["Hipo Telhas", "5 L", 39.9],
      ],
      // VAPT (desativado): [["Cloro Ativo","5 L",39.9]]
    },
  },
  {
    id: "automotivo",
    titulo: "🚗 Automotivo",
    icone: "fa-car",
    marcas: {
      ATTIVO: [["Shampoo Lava Carros com Cera", "5 L", 39.9]],
      HEBROM: [["Shampoo Lava Carros com Cera", "5 L", 38.9]],
      "SÃO PAULO": [["Shampoo Lava Carros com Cera", "5 L", 33.9]],
    },
  },
  {
    id: "kits",
    titulo: "📦 Kits",
    icone: "fa-box-open",
    marcas: {
      ATTIVO: [
        [
          "Kit Casa Completa",
          "Kit",
          156.9,
          "",
          "Sabão Líquido · Amaciante · Alvejante sem Cloro · Água Sanitária · Limpador Perfumado · Limpador Perfumado com Álcool (5 L cada)",
        ],
        [
          "Kit Casa Limpa",
          "Kit",
          69.9,
          "",
          "Água Sanitária · Limpador Perfumado · Limpador Perfumado com Álcool (5 L cada)",
        ],
        [
          "Kit Cozinha Brilhando",
          "Kit",
          94.9,
          "",
          "Detergente · Desincrustante Grill Plus · Limpador Perfumado com Álcool (5 L cada)",
        ],
        [
          "Kit Roupa Perfeita",
          "Kit",
          85.9,
          "",
          "Sabão Líquido · Amaciante · Alvejante sem Cloro (5 L cada)",
        ],
        [
          "Kit Econômico Mensal",
          "Kit",
          63.9,
          "",
          "Água Sanitária · Detergente · Limpador Perfumado (5 L cada)",
        ],
      ],
      HEBROM: [
        [
          "Kit Casa Completa",
          "Kit",
          154.9,
          "",
          "Sabão Líquido · Amaciante · Alvejante sem Cloro · Água Sanitária · Limpador Perfumado · Álcool Perfumado (5 L cada)",
        ],
        [
          "Kit Casa Limpa",
          "Kit",
          64.9,
          "",
          "Água Sanitária · Limpador Perfumado · Álcool Perfumado (5 L cada)",
        ],
        [
          "Kit Cozinha Brilhando",
          "Kit",
          84.9,
          "",
          "Detergente · Desengordurante · Álcool Perfumado (5 L cada)",
        ],
        [
          "Kit Roupa Perfeita",
          "Kit",
          87.9,
          "",
          "Sabão Líquido · Amaciante · Alvejante sem Cloro (5 L cada)",
        ],
        [
          "Kit Econômico Mensal",
          "Kit",
          57.9,
          "",
          "Água Sanitária · Detergente · Limpador Perfumado (5 L cada)",
        ],
      ],
      "SÃO PAULO": [
        [
          "Kit Casa Completa",
          "Kit",
          119.9,
          "",
          "Sabão Líquido · Amaciante · Alvejante sem Cloro · Água Sanitária Perfumada · Limpador Perfumado (5 L cada)",
        ],
        [
          "Kit Casa Limpa",
          "Kit",
          59.9,
          "",
          "Água Sanitária · Limpador Perfumado · Multiuso (5 L cada)",
        ],
        [
          "Kit Cozinha Brilhando",
          "Kit",
          81.9,
          "",
          "Detergente · Multiuso · Detergente Alcalino Clorado (5 L cada)",
        ],
        [
          "Kit Roupa Perfeita",
          "Kit",
          84.9,
          "",
          "Sabão Líquido · Amaciante · Alvejante sem Cloro (5 L cada)",
        ],
        [
          "Kit Econômico Mensal",
          "Kit",
          64.9,
          "",
          "Água Sanitária Perfumada · Detergente Alcalino Clorado · Limpador Perfumado (5 L cada)",
        ],
      ],
    },
  },
  {
    id: "aromatizantes",
    titulo: "💨 Aromatizantes",
    icone: "fa-wind",
    marcas: {
      ATTIVO: [
        [
          "Aromatizante de Ambiente",
          "500 ml",
          29.9,
          "Flor de Cerejeira, Limão Siciliano",
        ],
        ["Água Perfumada", "500 ml", 39.9, "Tecidos Nobres"],
      ],
      HEBROM: [
        ["Aromatizante Spray", "500 ml", 29.9, "Car, Glamour, Intense"],
        [
          "Água Perfumada",
          "500 ml",
          29.9,
          "Baby, Bamboo, Cravo e Canela, Gold Smell, Vanilla",
        ],
        [
          "Difusor Aromático",
          "300 ml",
          33.9,
          "Bambu, Cravo e Canela, Cereja e Avelã",
        ],
      ],
      "SÃO PAULO": [
        ["Água de Lençol", "250 ml", 34.9, "Abraço Carinhoso, Aconchego"],
        ["Neutralizador de Odores", "250 ml", 34.9, "Bella, London"],
        [
          "Odorizador de Ambiente",
          "120 ml",
          19.9,
          "Amor Amor, Canela, Citrus, Kiss, Sol, Tutti-Frutti",
        ],
      ],
    },
  },
  {
    id: "utensilios",
    titulo: "🧹 Utensílios",
    icone: "fa-broom",
    marcas: {
      UTENSÍLIOS: [
        // ["Mop Limpa Vidros", "Unidade", 38.9],
        // ["Mop 9 Litros", "Unidade", 98.9],
        // Novos utensílios: copie a linha acima e mude nome, volume e preço.
        // Ex.: ["Rodo 40 cm", "Unidade", 24.9],
      ],
    },
  },
  // PAPÉIS (desativado) — reative copiando para cima:
  // { id:"papeis", titulo:"🧻 Papéis", icone:"fa-toilet-paper", marcas:{
  //   HIGIÊNICO:[["Papel Higiênico Branco Rolão","8 x 300m",63.9],["Papel Higiênico Luxo Rolão","8 x 300m",83.9],["Papel Higiênico Folha Simples","12 x 30m",13.9],["Papel Higiênico Folha Simples","16 x 30m",null],["Papel Higiênico Folha Dupla","16 x 30m",null]],
  //   TOALHA:[["Papel Toalha Folha Simples Rolão","6 x 200m",77.9],["Papel Toalha Luxo Autocortante Rolão","6 x 200m",157.9],["Papel Toalha Interfolhado Comum","5 x 1000",61.9],["Papel Toalha Interfolhado Luxo","5 x 1000",91.9]],
  //   GUARDANAPO:[["Guardanapo de Papel","6000 folhas 10x20cm",87.9],["Guardanapo de Papel","2000 folhas 14x14cm",71.9]] }},
];

// ── UTILITÁRIOS ──
const brl = (v) => "R$ " + v.toFixed(2).replace(".", ",");
const slug = (t) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const norm = (t) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Monta { id: {nome, marca, vol, preco, frag, kit} }
const PRODUTOS = {};
CATALOGO.forEach((cat) =>
  Object.entries(cat.marcas).forEach(([marca, lista]) =>
    lista.forEach(([nome, vol, preco, frag, kit]) => {
      PRODUTOS[`${nome}|${marca}`] = {
        nome,
        marca,
        vol,
        preco,
        frag,
        kit,
        cat: cat.id,
      };
    }),
  ),
);

// ── CARD ──
function cardHTML(id, destaque, selo) {
  const p = PRODUTOS[id];
  const off = p.preco === null;
  const foto = `imagens/produtos/${slug(p.nome + " " + p.marca)}.jpg`;
  const nomeCompleto = p.nome + (p.marca === "SÃO PAULO" ? "" : "");
  // descrição (vem do descricoes.js; sem descrição = sem botão)
  const desc = (typeof DESCRICOES !== "undefined" && DESCRICOES[id]) || "";
  return `
  <div class="product-card${destaque ? " destaque-card" : ""}${off ? " indisponivel" : ""}" data-id="${id}">
    ${destaque ? `<span class="selo">${selo || "🔥 Mais vendido"}</span>` : ""}
    <div class="product-img-wrap"><img src="${foto}" alt="${nomeCompleto} ${p.marca}" loading="lazy"></div>
    <div class="product-info">
      <span class="badge-marca">${p.marca}</span>
      <h3>${nomeCompleto}</h3>
      <span class="product-vol">${p.vol}</span>
      ${desc ? `<button type="button" class="btn-desc" aria-expanded="false"><span>Ver descrição</span><i class="fas fa-chevron-down"></i></button><div class="desc-produto" hidden>${desc}</div>` : ""}
      ${p.frag ? `<p class="fragrancia"><strong>Fragrâncias:</strong> ${p.frag}</p>` : ""}
      ${p.kit ? `<div class="kit-conteudo">${p.kit}</div>` : ""}
      <div class="product-footer">
        <span class="preco">${off ? "Indisponível" : brl(p.preco)}</span>
        <div class="qty-control">
          <button class="qty-btn" data-id="${id}" data-d="-1" aria-label="Diminuir" ${off ? "disabled" : ""}>−</button>
          <span class="qty-val">0</span>
          <button class="qty-btn" data-id="${id}" data-d="1" aria-label="Aumentar" ${off ? "disabled" : ""}>+</button>
        </div>
      </div>
    </div>
  </div>`;
}

// Foto que não existe: mostra a inicial da marca em vez de ícone quebrado
function tratarFotosQuebradas(raiz) {
  raiz.querySelectorAll(".product-img-wrap img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const wrap = img.parentElement;
        wrap.classList.add("sem-foto");
        wrap.textContent = img
          .closest(".product-card")
          .querySelector(".badge-marca")
          .textContent.charAt(0);
      },
      { once: true },
    );
  });
}

// ── RENDERIZAÇÃO ──
function renderCatalogo() {
  const grid = document.getElementById("produtosGrid");
  if (!grid) return;
  grid.innerHTML = CATALOGO.map((cat, i) => {
    const marcas = Object.keys(cat.marcas).filter((m) => cat.marcas[m].length);
    return `
    <div class="acc-categoria${i === 0 ? " aberta" : ""}" id="cat-${cat.id}">
      <button class="acc-categoria-btn" onclick="toggleCategoria('cat-${cat.id}')">
        <span class="btn-esquerda"><i class="fas ${cat.icone} icone-cat"></i>${cat.titulo}</span>
        <i class="fas fa-chevron-down seta"></i>
      </button>
      <div class="acc-categoria-body">
        <div class="sub-abas" id="subabas-${cat.id}">
          ${marcas.map((m, j) => `<button class="sub-aba-btn${j === 0 ? " ativa" : ""}" onclick="trocarSubAba('${cat.id}','${slug(m)}',this)">${m}</button>`).join("")}
        </div>
        ${marcas
          .map(
            (m, j) => `
        <div class="sub-aba-painel${j === 0 ? " ativa" : ""}" id="painel-${cat.id}-${slug(m)}">
          <div class="produtos-grid">${cat.marcas[m].map(([nome]) => cardHTML(`${nome}|${m}`, false)).join("")}</div>
        </div>`,
          )
          .join("")}
      </div>
    </div>`;
  }).join("");
  tratarFotosQuebradas(grid);
}

// comPosicao = true: selo "1º mais vendido", "2º..." (ranking real da planilha)
function renderDestaques(ids, comPosicao) {
  const grid = document.getElementById("destaquesGrid");
  if (!grid) return;
  ids = (ids || []).filter((id) => PRODUTOS[id]);
  if (!ids.length) {
    document.getElementById("destaques").style.display = "none";
    return;
  }
  document.getElementById("destaques").style.display = "";
  grid.innerHTML = ids
    .map((id, i) =>
      cardHTML(id, true, comPosicao ? `🔥 ${i + 1}º mais vendido` : null),
    )
    .join("");
  tratarFotosQuebradas(grid);
  atualizarCarrinho(); // mantém as quantidades já escolhidas
}

// Padroniza o nome para comparar vendas antigas e novas
// (ex.: "HEBRON 5Lts" na planilha = "HEBROM 5 L" no catálogo)
const chaveProduto = (t) =>
  String(t)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/hebron/g, "hebrom")
    .replace(/solupan/g, "solupam")
    .replace(/lts\b/g, "l")
    .replace(/[^a-z0-9%]/g, "");

// Busca o ranking no Apps Script (só nomes de produtos, sem quantidades)
async function carregarMaisVendidos() {
  if (!URL_PLANILHA || URL_PLANILHA.startsWith("COLE_AQUI")) return;
  try {
    const resp = await fetch(`${URL_PLANILHA}?acao=ranking`);
    const dados = await resp.json();
    console.log("Ranking recebido:", dados);

    const porRotulo = {};
    Object.entries(PRODUTOS).forEach(([id, p]) => {
      porRotulo[chaveProduto(`${p.nome} ${p.marca} ${p.vol}`)] = id;
    });

    const encontrados = (dados.ranking || [])
      .map((rotulo) => porRotulo[chaveProduto(rotulo)])
      .filter((id) => id && PRODUTOS[id].preco !== null);
    const ids = [...new Set(encontrados)].slice(0, QTD_DESTAQUES);

    // só usa o ranking se tiver produtos suficientes; senão mantém a reserva
    if (ids.length >= QTD_DESTAQUES) renderDestaques(ids, true);
  } catch (err) {
    console.error("Não foi possível carregar os mais vendidos:", err);
  }
}

// ── ACORDEÃO E SUB-ABAS ──
function toggleCategoria(id) {
  document.getElementById(id)?.classList.toggle("aberta");
}

function trocarSubAba(grupo, aba, btn) {
  document
    .querySelectorAll(`#subabas-${grupo} .sub-aba-btn`)
    .forEach((b) => b.classList.remove("ativa"));
  document
    .querySelectorAll(`[id^="painel-${grupo}-"]`)
    .forEach((p) => p.classList.remove("ativa"));
  btn.classList.add("ativa");
  document.getElementById(`painel-${grupo}-${aba}`)?.classList.add("ativa");
}

// ── CARRINHO (um só, sincronizado entre destaques e catálogo) ──
const carrinho = {}; // id -> quantidade

function atualizarCarrinho() {
  document.querySelectorAll(".product-card").forEach((card) => {
    const q = carrinho[card.dataset.id] || 0;
    card.querySelector(".qty-val").textContent = q;
    card.classList.toggle("selecionado", q > 0);
  });

  const resumo = document.getElementById("carrinhoResumo");
  const lista = document.getElementById("carrinhoLista");
  let total = 0;
  lista.innerHTML = "";
  Object.entries(carrinho).forEach(([id, qty]) => {
    if (qty <= 0) return;
    const p = PRODUTOS[id];
    total += qty * p.preco;
    const li = document.createElement("li");
    li.innerHTML = `<span>${qty}× ${p.nome} ${p.marca} (${p.vol})</span><span>${brl(qty * p.preco)}</span>`;
    lista.appendChild(li);
  });
  resumo.style.display = total > 0 ? "block" : "none";
  document.getElementById("carrinhoTotal").textContent = brl(total);
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".qty-btn[data-id]");
  if (!btn || btn.disabled) return;
  const id = btn.dataset.id;
  carrinho[id] = Math.max(0, (carrinho[id] || 0) + Number(btn.dataset.d));
  atualizarCarrinho();
});

// ── ABRIR / FECHAR DESCRIÇÃO DO PRODUTO ──
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-desc");
  if (!btn) return;
  const painel = btn.nextElementSibling;
  const abrir = painel.hidden;
  painel.hidden = !abrir;
  btn.classList.toggle("aberto", abrir);
  btn.setAttribute("aria-expanded", abrir);
  btn.querySelector("span").textContent = abrir
    ? "Ocultar descrição"
    : "Ver descrição";
});

// ── MENU MOBILE E SCROLL SUAVE ──
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => mainNav.classList.toggle("open"));

document.querySelectorAll('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const alvo = document.querySelector(a.getAttribute("href"));
    if (alvo) {
      e.preventDefault();
      alvo.scrollIntoView({ behavior: "smooth", block: "start" });
      mainNav?.classList.remove("open");
    }
  }),
);

// ── VENDEDOR ATUAL (?vendedor=ID) ──
function pegarVendedorAtual() {
  const idURL = new URLSearchParams(window.location.search).get("vendedor");
  if (idURL && VENDEDORES[idURL]) localStorage.setItem("vendedorId", idURL);
  const id = localStorage.getItem("vendedorId") || "loja";
  return { id, ...(VENDEDORES[id] || VENDEDORES.loja) };
}

// ── MENSAGEM DO WHATSAPP ──
function montarMensagem(nome, telefone, endereco, obs, vendedor, indicadoPor) {
  const itens = Object.entries(carrinho)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => {
      const p = PRODUTOS[id];
      return {
        nomeProd: `${p.nome} ${p.marca} ${p.vol}`,
        qty,
        subtotal: qty * p.preco,
      };
    });
  if (!itens.length) return null;

  const itensTexto = itens
    .map((i) => `  • ${i.qty}x ${i.nomeProd} (${brl(i.subtotal)})`)
    .join("\n");
  const total = itens.reduce((s, i) => s + i.subtotal, 0);

  let msg = `Olá! Gostaria de fazer um pedido 😊\n\n`;
  msg += `*Nome:* ${nome}\n*Endereço:* ${endereco}\n*Telefone:* ${telefone}\n`;
  if (obs) msg += `*Observações:* ${obs}\n`;
  if (indicadoPor) msg += `*Indicado por:* ${indicadoPor}\n`;
  msg += `\n*Pedido:*\n${itensTexto}\n\n*Total:* ${brl(total)}`;

  return {
    msg,
    destino: vendedor?.whatsapp || NUMERO_CENTRAL,
    vendedorNome: vendedor?.nome || "Casa do Sabão (Loja)",
    itensTexto,
    total,
  };
}

// ── REGISTRO NA PLANILHA (best-effort, não bloqueia o WhatsApp) ──
function registrarVendaNaPlanilha(dados) {
  if (!URL_PLANILHA || URL_PLANILHA.startsWith("COLE_AQUI")) return;
  fetch(URL_PLANILHA, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(dados),
  }).catch((err) => console.error("Erro ao registrar venda na planilha:", err));
}

// ── FORMULÁRIO ──
function initFormHome() {
  const btn = document.getElementById("enviarPedidoHome");
  const aviso = document.getElementById("avisoHome");
  if (!btn) return;
  const val = (id) => document.getElementById(id)?.value.trim() || "";

  btn.addEventListener("click", () => {
    const nome = val("nomeHome"),
      telefone = val("telefoneHome"),
      endereco = val("enderecoHome");
    const obs = val("obsHome"),
      indicadoPor = val("indicadoPor");

    if (!nome || !telefone || !endereco) {
      aviso.textContent = "Por favor, preencha nome, telefone e endereço.";
      return;
    }
    const r = montarMensagem(
      nome,
      telefone,
      endereco,
      obs,
      pegarVendedorAtual(),
      indicadoPor,
    );
    if (!r) {
      aviso.textContent = "Adicione pelo menos um produto ao pedido.";
      return;
    }
    aviso.textContent = "";

    registrarVendaNaPlanilha({
      vendedor: r.vendedorNome,
      cliente: nome,
      telefone,
      endereco,
      itens: r.itensTexto,
      total: r.total,
      observacoes: obs,
      indicadoPor,
    });
    window.open(
      `https://api.whatsapp.com/send?phone=${r.destino}&text=${encodeURIComponent(r.msg)}`,
      "_blank",
    );
  });
}

// ── STATUS DA LOJA (horário de Brasília) ──
function verificarStatusLoja() {
  const el = document.getElementById("statusLoja");
  if (!el) return;
  const agora = new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }),
  );
  const dia = agora.getDay();
  const min = agora.getHours() * 60 + agora.getMinutes();
  let aberto = false;
  if (dia >= 1 && dia <= 5) aberto = min >= 13 * 60 + 30 && min < 19 * 60;
  else if (dia === 6) aberto = min >= 8 * 60 + 30 && min < 12 * 60;

  el.classList.remove("aberto", "fechado");
  el.classList.add(aberto ? "aberto" : "fechado");
  el.querySelector(".status-texto").textContent = aberto
    ? "(ABERTO)"
    : "(FECHADO)";
}

// ── BUSCA ──
function initBusca() {
  const input = document.getElementById("buscaProduto");
  const limpar = document.getElementById("limparBusca");
  const resultado = document.getElementById("buscaResultado");
  if (!input) return;
  let t;

  const buscar = (original) => {
    const termo = norm(original.trim());
    const cards = document.querySelectorAll("#produtosGrid .product-card");
    const cats = document.querySelectorAll("#produtosGrid .acc-categoria");
    document
      .querySelectorAll(".sub-aba-painel")
      .forEach((p) => p.classList.remove("busca-match"));

    if (!termo) {
      document.body.classList.remove("busca-ativa");
      cards.forEach((c) => (c.style.display = ""));
      cats.forEach((c, i) => c.classList.toggle("aberta", i === 0));
      resultado.textContent = "";
      resultado.classList.remove("sem-resultado");
      return;
    }

    document.body.classList.add("busca-ativa");
    let total = 0;
    const comResultado = new Set();
    cards.forEach((card) => {
      const achou = norm(card.textContent).includes(termo);
      card.style.display = achou ? "" : "none";
      if (achou) {
        total++;
        card.closest(".sub-aba-painel")?.classList.add("busca-match");
        comResultado.add(card.closest(".acc-categoria"));
      }
    });
    cats.forEach((c) => c.classList.toggle("aberta", comResultado.has(c)));
    resultado.textContent = total
      ? `${total} produto(s) encontrado(s).`
      : `Nenhum produto encontrado para "${original}".`;
    resultado.classList.toggle("sem-resultado", !total);
  };

  input.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => buscar(input.value), 200);
    limpar.style.display = input.value ? "flex" : "none";
  });
  limpar.addEventListener("click", () => {
    input.value = "";
    limpar.style.display = "none";
    buscar("");
    input.focus();
  });
}

// ── INDIQUE UM AMIGO ──
function copiarLinkIndicacao() {
  const link = "https://halanfernandes.github.io/casa-do-sabao/"; // trocar pelo domínio quando comprar
  navigator.clipboard
    .writeText(link)
    .then(() => {
      const f = document.getElementById("copia-feedback");
      f.style.display = "inline";
      setTimeout(() => (f.style.display = "none"), 2000);
    })
    .catch(() =>
      alert(
        "Não foi possível copiar automaticamente. Copie manualmente: " + link,
      ),
    );
}

// ── INICIALIZAÇÃO ──
document.addEventListener("DOMContentLoaded", () => {
  renderDestaques(MAIS_VENDIDOS, false); // reserva, aparece já
  renderCatalogo();
  initBusca();
  initFormHome();
  verificarStatusLoja();
  setInterval(verificarStatusLoja, 60000);
  carregarMaisVendidos(); // troca pela lista real da planilha
});
