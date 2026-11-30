# AV2-MongoDB-TechStore_final

# AV2 Prática — TechStore

**Aluno:** Henrique Gregorio  
**Turma:** 2º ano Técnico em TI  
**Disciplina:** Banco de Dados  
**Projeto:** E-Commerce de Tecnologia e Hardware

## Descrição

A TechStore é um projeto de banco de dados para uma loja virtual de produtos de tecnologia e hardware, desenvolvido utilizando MongoDB (NoSQL).

O sistema organiza informações de produtos, clientes e pedidos, permitindo armazenar, consultar, atualizar e remover dados.

## Coleções

- **Produtos:** nome, categoria, preço, estoque, especificações técnicas e tags.
- **Clientes:** informações dos clientes, cidade, endereço e interesses.
- **Pedidos:** compras, itens, valores, status e formas de pagamento.

## Tecnologias utilizadas

- MongoDB
- MongoDB Playground
- Visual Studio Code
- GitHub

## Operações desenvolvidas

- `insertOne()` e `insertMany()`
- `find()` com `$gt` e `$in`
- Projeção de campos
- `updateOne()` com `$set` e `$push`
- `updateMany()` com `$set`
- `deleteOne()`
- Aggregation Pipeline com `$match`, `$group`, `$sum`, `$avg`, `$project` e `$sort`

## Modelagem NoSQL

O MongoDB permite flexibilidade na estrutura dos documentos, utilizando objetos incorporados e arrays. Isso permite armazenar especificações diferentes para cada produto.

## Objetivo

Demonstrar na prática os conceitos de banco de dados NoSQL, incluindo modelagem, inserção, consultas, atualização, exclusão e análise de dados por agregação.
