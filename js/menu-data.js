/* ============================================================
   Carrinho da Lúcia — Dados do cardápio
   ------------------------------------------------------------
   Este é o único arquivo que precisa ser editado para atualizar
   produtos, sabores ou valores. A apresentação fica em
   js/script.js e css/style.css.

   Como editar:
   • "precos": lista com um ou dois valores em texto, exatamente
     como no cardápio físico (ex.: ["180,00", "200,00"]).
   • "sabores": lista de sabores disponíveis (opcional).
   • "ampla": true  → cartão largo, com itens em 2 colunas no
     desktop (usado em Frutos do Mar, Bebidas e Doses).
   • layout: "destaque" → cartão do Combo, que usa "composicao"
     (itens inclusos) e "precos" no nível da categoria.
   ============================================================ */

window.MENU_DATA = {
  nome: "Carrinho da Lúcia",

  categorias: [
    {
      id: "porcoes-frutos-do-mar",
      nome: "Porções Frutos do Mar",
      nomeCurto: "Frutos do Mar",
      icone: "fish",
      ampla: true,
      itens: [
        { nome: "Camarão", precos: ["180,00", "200,00"] },
        { nome: "Cação", precos: ["180,00", "200,00"] },
        { nome: "Filé de Merluza", precos: ["180,00", "200,00"] },
        { nome: "Isca de Peixe", precos: ["180,00", "200,00"] },
        { nome: "Manjubinha", precos: ["180,00", "200,00"] },
        { nome: "Porquinho", precos: ["180,00", "200,00"] },
        { nome: "Filé de Tilápia", precos: ["180,00", "200,00"] }
      ]
    },

    {
      id: "combo",
      nome: "Combo",
      nomeCurto: "Combo",
      icone: "basket",
      layout: "destaque",
      composicao: ["Isca de peixe", "Camarão", "Batata", "Cebola"],
      precos: ["400,00"]
    },

    {
      id: "porcoes-diversas",
      nome: "Porções Diversas",
      nomeCurto: "Porções",
      icone: "fries",
      itens: [
        { nome: "Fritas", precos: ["80,00"] },
        { nome: "Calabresa", precos: ["100,00"] },
        { nome: "Cebola Empanada", precos: ["70,00"] },
        { nome: "Frango à Passarinho", precos: ["100,00"] }
      ]
    },

    {
      id: "pasteis",
      nome: "Pastéis",
      nomeCurto: "Pastéis",
      icone: "pastel",
      itens: [
        { nome: "Bauru", precos: ["20,00"] },
        { nome: "Carne", precos: ["20,00"] },
        { nome: "Pizza", precos: ["20,00"] },
        { nome: "Queijo", precos: ["20,00"] },
        { nome: "Frango c/ Catupiry", precos: ["20,00"] }
      ]
    },

    {
      id: "hot-dog",
      nome: "Hot Dog",
      nomeCurto: "Hot Dog",
      icone: "hotdog",
      itens: [
        { nome: "Hot Dog", precos: ["20,00"] }
      ]
    },

    {
      id: "bebidas",
      nome: "Bebidas",
      nomeCurto: "Bebidas",
      icone: "cup",
      ampla: true,
      itens: [
        { nome: "Itaipava / Brahma / Skol", precos: ["10,00"] },
        { nome: "Budweiser", precos: ["12,00"] },
        { nome: "Heineken / Original", precos: ["12,00"] },
        { nome: "Refrigerante (lata)", precos: ["8,00"] },
        { nome: "Água Mineral", precos: ["7,00"] },
        { nome: "Água com Gás", precos: ["8,00"] },
        { nome: "Energético", precos: ["25,00"] },
        { nome: "Coco Gelado", precos: ["15,00"] },
        { nome: "Gelo de Coco", precos: ["8,00"] }
      ]
    },

    {
      id: "batidas-e-caipirinhas",
      nome: "Batidas e Caipirinhas",
      nomeCurto: "Batidas",
      icone: "cocktail",
      sabores: ["Abacaxi", "Coco", "Limão", "Maracujá", "Kiwi", "Morango"],
      itens: [
        { nome: "Com Pinga", precos: ["30,00"] },
        { nome: "Com Vodka", precos: ["35,00"] },
        { nome: "Com Smirnoff", precos: ["40,00"] },
        { nome: "Com Saquê", precos: ["30,00"] },
        { nome: "Espanhola", precos: ["30,00"] }
      ]
    },

    {
      id: "sucos",
      nome: "Sucos",
      nomeCurto: "Sucos",
      icone: "juice",
      sabores: ["Abacaxi", "Coco", "Maracujá", "Limão", "Morango", "Kiwi"],
      itens: [
        { nome: "C/ Água", precos: ["17,00"] },
        { nome: "C/ Leite Condensado", precos: ["17,00"] }
      ]
    },

    {
      id: "doses",
      nome: "Doses",
      nomeCurto: "Doses",
      icone: "shot",
      ampla: true,
      itens: [
        { nome: "51", precos: ["7,00"] },
        { nome: "V. Barreiro", precos: ["7,00"] },
        { nome: "Campari", precos: ["25,00"] },
        { nome: "Conhaque", precos: ["20,00"] },
        { nome: "Cynar", precos: ["15,00"] },
        { nome: "Martini", precos: ["20,00"] },
        { nome: "Vinho (copo)", precos: ["15,00"] },
        { nome: "Vodka Askov", precos: ["15,00"] },
        { nome: "Whisky", precos: ["25,00"] },
        { nome: "Ypióca", precos: ["15,00"] }
      ]
    }
  ]
};
