
/*
==========================================================
AV2 PRATICA - PROJETO FINAL MongoDB / NoSQL
Projeto: Henrique_TechStore_2BTI
Cenario: E-Commerce de Tecnologia e Hardware
Aluno: Henrique
==========================================================

README:
A TechStore e uma loja virtual de produtos de tecnologia.
O MongoDB foi escolhido por permitir documentos flexiveis,
objetos incorporados e arrays, facilitando o armazenamento
de produtos com especificacoes diferentes.

Em bancos NoSQL, os dados podem ter estruturas diferentes
dentro da mesma colecao, alem de permitir escalabilidade
horizontal para acompanhar o crescimento do sistema.
==========================================================
*/

// Seleciona o banco de dados do projeto
use('Henrique_TechStore_2BTI');

// LIMPEZA INICIAL
// Apaga os dados anteriores dessas colecoes para evitar duplicatas.
// Use este script somente no banco do projeto.

db.Clientes.deleteMany({});
db.Produtos.deleteMany({});
db.Pedidos.deleteMany({});


// ==========================================================
// ETAPA 1 - MODELAGEM E POVOAMENTO
// INSERTONE E INSERTMANY
// ==========================================================


// -------------------------
// COLECAO: PRODUTOS
// -------------------------

// Inserindo um produto individual
db.Produtos.insertOne({
    nome: "RTX 4060",
    categoria: "Placa de Video",
    preco: 1899.90,
    estoque: 10,
    especificacoes: {
        memoria: "8GB GDDR6",
        fabricante: "NVIDIA"
    },
    tags: ["GPU", "Gamer", "NVIDIA"]
});

// Inserindo varios produtos
db.Produtos.insertMany([
    {
        nome: "Ryzen 5 5600",
        categoria: "Processador",
        preco: 899.90,
        estoque: 15,
        especificacoes: {
            nucleos: 6,
            threads: 12,
            socket: "AM4"
        },
        tags: ["CPU", "AMD", "Gamer"]
    },
    {
        nome: "Kingston Fury 16GB",
        categoria: "Memoria RAM",
        preco: 299.90,
        estoque: 20,
        especificacoes: {
            capacidade: "16GB",
            frequencia: "3200MHz"
        },
        tags: ["RAM", "DDR4"]
    },
    {
        nome: "SSD NVMe 1TB",
        categoria: "Armazenamento",
        preco: 459.90,
        estoque: 8,
        especificacoes: {
            capacidade: "1TB",
            interface: "NVMe"
        },
        tags: ["SSD", "Armazenamento"]
    },
    {
        nome: "Headset Gamer",
        categoria: "Periferico",
        preco: 199.90,
        estoque: 3,
        especificacoes: {
            conexao: "USB",
            microfone: true
        },
        tags: ["Audio", "Gamer"],
        obsoleto: true
    }
]);


// -------------------------
// COLECAO: CLIENTES
// -------------------------

// Inserindo um cliente individual
db.Clientes.insertOne({
    nome: "Lucas Ferreira",
    email: "lucas@email.com",
    idade: 19,
    cidade: "Campinas",
    ativo: true,
    endereco: {
        rua: "Rua das Flores",
        numero: 120
    },
    interesses: ["Hardware", "Games"]
});

// Inserindo varios clientes
db.Clientes.insertMany([
    {
        nome: "Mariana Costa",
        email: "mariana@email.com",
        idade: 22,
        cidade: "Artur Nogueira",
        ativo: true,
        endereco: {
            rua: "Rua Central",
            numero: 45
        },
        interesses: ["Notebook", "Perifericos"]
    },
    {
        nome: "Pedro Santos",
        email: "pedro@email.com",
        idade: 17,
        cidade: "Limeira",
        ativo: true,
        endereco: {
            rua: "Rua Brasil",
            numero: 80
        },
        interesses: ["PC Gamer", "Hardware"]
    },
    {
        nome: "Ana Oliveira",
        email: "ana@email.com",
        idade: 25,
        cidade: "Mogi Mirim",
        ativo: false,
        endereco: {
            rua: "Rua do Comercio",
            numero: 210
        },
        interesses: ["Tecnologia"]
    }
]);


// -------------------------
// COLECAO: PEDIDOS
// -------------------------

// Os pedidos possuem arrays de itens incorporados.
// Cada item possui seus proprios campos.

db.Pedidos.insertMany([
    {
        cliente: "Lucas Ferreira",
        cidade: "Campinas",
        data: new Date("2026-11-20"),
        status: "Concluido",
        itens: [
            {
                produto: "RTX 4060",
                quantidade: 1,
                preco: 1899.90
            },
            {
                produto: "Kingston Fury 16GB",
                quantidade: 2,
                preco: 299.90
            }
        ],
        total: 2499.70,
        pagamento: {
            forma: "Cartao",
            parcelas: 3
        }
    },
    {
        cliente: "Mariana Costa",
        cidade: "Artur Nogueira",
        data: new Date("2026-11-21"),
        status: "Concluido",
        itens: [
            {
                produto: "Ryzen 5 5600",
                quantidade: 1,
                preco: 899.90
            },
            {
                produto: "SSD NVMe 1TB",
                quantidade: 1,
                preco: 459.90
            }
        ],
        total: 1359.80,
        pagamento: {
            forma: "Pix"
        }
    },
    {
        cliente: "Pedro Santos",
        cidade: "Limeira",
        data: new Date("2026-11-22"),
        status: "Concluido",
        itens: [
            {
                produto: "Headset Gamer",
                quantidade: 1,
                preco: 199.90
            }
        ],
        total: 199.90,
        pagamento: {
            forma: "Pix"
        }
    },
    {
        cliente: "Ana Oliveira",
        cidade: "Mogi Mirim",
        data: new Date("2026-11-23"),
        status: "Cancelado",
        itens: [
            {
                produto: "Kingston Fury 16GB",
                quantidade: 1,
                preco: 299.90
            }
        ],
        total: 299.90,
        pagamento: {
            forma: "Cartao",
            parcelas: 1
        }
    }
]);


// ==========================================================
// ETAPA 2 - CONSULTAS E FILTROS AVANCADOS
// FIND E OPERADORES
// ==========================================================


// 1. Operador de comparacao $gt
// Busca produtos com preco maior que 500 reais

db.Produtos.find({
    preco: { $gt: 500 }
});


// 2. Operador $in
// Busca produtos de varias categorias

db.Produtos.find({
    categoria: {
        $in: ["Processador", "Placa de Video", "Memoria RAM"]
    }
});


// 3. Projecao
// Exibe somente nome, categoria e preco.
// O _id e ocultado.

db.Produtos.find(
    {},
    {
        _id: 0,
        nome: 1,
        categoria: 1,
        preco: 1
    }
);


// ==========================================================
// ETAPA 3 - MANIPULACAO E MANUTENCAO DE DADOS
// UPDATE E DELETE
// ==========================================================


// 1. updateOne com $set
// Atualiza o preco de um unico produto.

db.Produtos.updateOne(
    { nome: "RTX 4060" },
    {
        $set: {
            preco: 1799.90
        }
    }
);


// 2. updateMany com $set
// Marca como promocao os produtos com estoque maior que 10.

db.Produtos.updateMany(
    { estoque: { $gt: 10 } },
    {
        $set: {
            promocao: true
        }
    }
);


// 3. updateOne com $push
// Adiciona uma nova tag ao array de tags do produto.

db.Produtos.updateOne(
    { nome: "RTX 4060" },
    {
        $push: {
            tags: "Oferta"
        }
    }
);


// 4. deleteOne com filtro
// Remove somente o produto marcado como obsoleto.

db.Produtos.deleteOne({
    obsoleto: true
});


// ==========================================================
// ETAPA 4 - INTELIGENCIA ANALITICA
// AGGREGATION PIPELINE
// ==========================================================


// PIPELINE 1
// Relatorio de faturamento por cidade.
// Filtra pedidos concluidos, agrupa por cidade,
// calcula soma e media, e ordena pelo maior faturamento.

db.Pedidos.aggregate([
    {
        $match: {
            status: "Concluido"
        }
    },
    {
        $group: {
            _id: "$cidade",
            faturamentoTotal: { $sum: "$total" },
            mediaPedidos: { $avg: "$total" }
        }
    },
    {
        $sort: {
            faturamentoTotal: -1
        }
    }
]);


// PIPELINE 2
// Relatorio formatado para o usuario.
// Mostra o faturamento e quantidade de pedidos por cidade,
// com nomes de campos mais amigaveis e sem o _id.

db.Pedidos.aggregate([
    {
        $match: {
            status: "Concluido"
        }
    },
    {
        $group: {
            _id: "$cidade",
            faturamento: { $sum: "$total" },
            quantidadePedidos: { $sum: 1 }
        }
    },
    {
        $project: {
            _id: 0,
            cidade: "$_id",
            faturamentoTotal: "$faturamento",
            totalDePedidos: "$quantidadePedidos"
        }
    },
    {
        $sort: {
            faturamentoTotal: -1
        }
    }
]);


// ==========================================================
// FIM DO PROJETO AV2 - TECHSTORE
// ==========================================================
