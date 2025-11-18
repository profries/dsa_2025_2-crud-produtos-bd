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

async function buscarPorId(id) {
    const cliente = new Client(confCliente);
    await cliente.connect();

    const sql = "SELECT * FROM produtos WHERE id=$1";
    const result = await cliente.query(sql, [id]);

    await cliente.end();

    const produtoEncontrado = result.rows[0];
    return (produtoEncontrado);
}

async function atualizar(id, produto) {
    const sql = 'UPDATE produtos set nome=$1, preco=$2 WHERE id=$3 RETURNING *'
    const values = [produto.nome, produto.preco, id];

    const cliente = new Client(confCliente);
    await cliente.connect();

    const result = await cliente.query(sql, values);

    await cliente.end();

    const produtoAtualizado = result.rows[0];
    return (produtoAtualizado);
}

async function deletar(id) {
    const sql = 'DELETE FROM produtos WHERE id=$1 RETURNING *'
    const values = [id];

    const cliente = new Client(confCliente);
    await cliente.connect();

    const result = await cliente.query(sql, values);

    await cliente.end();

    const produtoDeletado = result.rows[0];
    return (produtoDeletado);
}

module.exports = {
    listar,
    inserir,
    buscarPorId,
    atualizar,
    deletar
}

