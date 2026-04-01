
   //Capturar elementos do DOM
  const codigoInput = document.getElementById("codigo");
  const botao = document.getElementById("buscarBtn");
  const nome = document.getElementById("nome");
  const preco = document.getElementById("preco");
  const categoria = document.getElementById("categoria");
  const mensagem = document.getElementById("mensagem");

   //Produtos mockados
  const produtos = {
    "001": {
      nome: "Notebook",
      preco: "R$ 3.000",
      categoria: "Eletrônicos",
       
    },
    "002": {
      nome: "Celular",
      preco: "R$ 1.500",
      categoria: "Eletrônicos",
       
    },
    "003": {
      nome: "Cadeira",
      preco: "R$ 400",
      categoria: "Móveis",
       
    },
    "004": {
    nome: "Mesa de Escritório",
    preco: "R$ 750",
    categoria: "Móveis",
     
  },
  "005": {
    nome: "Teclado Mecânico",
    preco: "R$ 350",
    categoria: "Acessórios",
     
  },
  "006": {
    nome: "Mouse Gamer",
    preco: "R$ 200",
    categoria: "Acessórios",
     
  },
  "007": {
    nome: "Monitor 24\"",
    preco: "R$ 1.200",
    categoria: "Eletrônicos",
     
  },
  "008": {
    nome: "Fone de Ouvido",
    preco: "R$ 180",
    categoria: "Áudio",
     
  },
  "009": {
    nome: "Caixa de Som Bluetooth",
    preco: "R$ 250",
    categoria: "Áudio",
     
  },
  "010": {
    nome: "Impressora",
    preco: "R$ 900",
    categoria: "Periféricos",
     
  },
  "011": {
    nome: "Webcam HD",
    preco: "R$ 220",
    categoria: "Periféricos",
     
  },
  "012": {
    nome: "HD Externo 1TB",
    preco: "R$ 450",
    categoria: "Armazenamento",
     
  },
  "013": {
    nome: "Pen Drive 64GB",
    preco: "R$ 80",
    categoria: "Armazenamento",
     
  },
  "014": {
    nome: "Smart TV 50\"",
    preco: "R$ 2.800",
    categoria: "Eletrônicos",
     
  },
  "015": {
    nome: "Ventilador",
    preco: "R$ 300",
    categoria: "Eletrodomésticos", 
  },
  "016": {
    nome: "Geladeira",
    preco: "R$ 3.500",
    categoria: "Eletrodomésticos",
     
  },
  "017": {
    nome: "Micro-ondas",
    preco: "R$ 600",
    categoria: "Eletrodomésticos",
     
  },
  "018": {
    nome: "Fogão",
    preco: "R$ 1.200",
    categoria: "Eletrodomésticos",
     
  },
  "019": {
    nome: "Liquidificador",
    preco: "R$ 150",
    categoria: "Eletrodomésticos",
     
  },
  "020": {
    nome: "Cafeteira",
    preco: "R$ 250",
    categoria: "Eletrodomésticos",
     
  },
  "021": {
    nome: "Ar-condicionado",
    preco: "R$ 2.200",
    categoria: "Climatização",
     
  },
  "022": {
    nome: "Aspirador de Pó",
    preco: "R$ 500",
    categoria: "Limpeza",
     
  },
  "023": {
    nome: "Ferro de Passar",
    preco: "R$ 120",
    categoria: "Utilidades",
     
  },
  "024": {
    nome: "Smartwatch",
    preco: "R$ 900",
    categoria: "Tecnologia",
     
  },
  "025": {
    nome: "Tablet",
    preco: "R$ 1.300",
    categoria: "Tecnologia",
     
  },
  "026": {
    nome: "Carregador Portátil",
    preco: "R$ 140",
    categoria: "Acessórios",
     
  },
  "027": {
    nome: "Câmera Digital",
    preco: "R$ 2.000",
    categoria: "Fotografia",
     
  },
  "028": {
    nome: "Tripé para Câmera",
    preco: "R$ 180",
    categoria: "Fotografia",
     
  },
  "029": {
    nome: "Luminária LED",
    preco: "R$ 90",
    categoria: "Iluminação",
     
  },
  "030": {
    nome: "Relógio de Parede",
    preco: "R$ 70",
    categoria: "Decoração",
     
  }
};

  // Função para limpar campos
  function limparCampos() {
    nome.textContent = "";
    preco.textContent = "";
    categoria.textContent = "";
  }

  // Função para mostrar mensagem
  function mostrarMensagem(msg) {
    mensagem.textContent = msg;
  }

  //Função de busca
  function buscarProduto() {
    const codigo = codigoInput.value.trim();

    limparCampos();
    mostrarMensagem("");

    //Validação
    if (codigo === "") {
      mostrarMensagem("Digite um código!");
      return;
    }

    const produto = produtos[codigo];

    if (!produto) {
      mostrarMensagem("Produto não encontrado!");
      return;
    }

    // Preencher dados
    nome.textContent = produto.nome;
    preco.textContent = produto.preco;
    categoria.textContent = produto.categoria;
  }

  // Evento
  botao.addEventListener("click", buscarProduto);

  //busca automática ao digitar
  //codigoInput.addEventListener("input", buscarProduto);

