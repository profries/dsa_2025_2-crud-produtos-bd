const { Client } = require("pg");

const confCliente = {
    user: "postgres",
    password: "password",
    host:"localhost",
    port: 5432,
    database: "crud_produtos" 
}

async function listar() {
    //Instancia cliente
    const cliente = new Client(confCliente);
    //conectar
    await cliente.connect();
    //executar query
    const res = await cliente.query("SELECT * FROM produtos ORDER BY id");
    const listaProdutos = res.rows;
    //fechar a conexao
    await cliente.end();

    return listaProdutos;
}

async function inserir(produto) {
    //Instancia cliente
    const cliente = new Client(confCliente);
    //conectar
    await cliente.connect();
    //executar query
    const sql = "INSERT INTO produtos (nome, preco) VALUES ($1,$2) RETURNING *";
    const values = [produto.nome, produto.preco];
    const res = await cliente.query(sql, values);
    const produtoInserido = res.rows[0];
    //fechar a conexao
    await cliente.end();

    return produtoInserido;
}

module.exports = {
    listar,
    inserir
}

