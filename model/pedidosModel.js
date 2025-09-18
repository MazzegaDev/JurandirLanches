const Database = require("../utils/dataBase");

class PedidosModel {
  #DB;
  #id;
  #nome;
  #endereco;
  #pao_id;
  #que_id;
  #ham_id;
  #aco_id;

  #pao_desc;
  #que_desc;
  #ham_desc;
  #aco_desc;

  get pao_desc() {
    return this.#pao_desc;
  }
  set pao_desc(desc) {
    this.#pao_desc = desc;
  }

  get que_desc() {
    return this.#que_desc;
  }
  set que_desc(desc) {
    this.#que_desc = desc;
  }

  get ham_desc() {
    return this.#ham_desc;
  }
  set ham_desc(desc) {
    this.#ham_desc = desc;
  }

  get aco_desc() {
    return this.#aco_desc;
  }
  set aco_desc(desc) {
    this.#aco_desc = desc;
  }

  get id() {
    return this.#id;
  }
  set id(id) {
    this.#id = id;
  }

  get nome() {
    return this.#nome;
  }
  set nome(nome) {
    this.#nome = nome;
  }

  get endereco() {
    return this.#endereco;
  }
  set endereco(endereco) {
    this.#endereco = endereco;
  }

  get pao_id() {
    return this.#pao_id;
  }
  set pao_id(id) {
    this.#pao_id = id;
  }

  get que_id() {
    return this.#que_id;
  }
  set que_id(id) {
    this.#que_id = id;
  }

  get ham_id() {
    return this.#ham_id;
  }
  set ham_id(id) {
    this.#ham_id = id;
  }

  get aco_id() {
    return this.#aco_id;
  }
  set aco_id(id) {
    this.#aco_id = id;
  }

  constructor(
    id,
    nome,
    endereco,
    pao_id,
    que_id,
    ham_id,
    aco_id,
    pao_desc,
    que_desc,
    ham_desc,
    aco_desc
  ) {
    this.#DB = new Database();
    this.#id = id;
    this.#nome = nome;
    this.#endereco = endereco;
    this.#pao_id = pao_id;
    this.#que_id = que_id;
    this.#ham_id = ham_id;
    this.#aco_id = aco_id;
    this.#pao_desc = pao_desc;
    this.#que_desc = que_desc;
    this.#ham_desc = ham_desc;
    this.#aco_desc = aco_desc;
  }

  async cadastrarPedido() {
    const sql =
      "insert into tb_pedido (ped_nome, ped_endereco, pao_id, que_id, ham_id, aco_id) values (?, ?, ?, ?, ?, ?)";

    const values = [
      this.#nome,
      this.#endereco,
      this.#pao_id,
      this.#que_id,
      this.#ham_id,
      this.#aco_id,
    ];

    const result = await this.#DB.ExecutaComandoNonQuery(sql, values);

    return result;
  }

  async listarPedidos() {
   const sql = `
       SELECT 
            p.ped_id as id,
            p.ped_nome as nome,
            p.ped_endereco as endereco,
            p.pao_id as pao_id,
            p.que_id as que_id,
            p.ham_id as ham_id,
            p.aco_id as aco_id,
            pao.pao_descricao as pao_desc,
            que.que_descricao as que_desc,
            ham.ham_descricao as ham_desc,
            aco.aco_descricao as aco_desc
        FROM tb_pedido p
        JOIN tb_pao pao ON p.pao_id = pao.pao_id
        JOIN tb_queijo que ON p.que_id = que.que_id
        JOIN tb_hamburguer ham ON p.ham_id = ham.ham_id
        JOIN tb_acompanhamento aco ON p.aco_id = aco.aco_id
    `;

    const rows = await this.#DB.ExecutaComando(sql);
    let ListaPedidos = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      let pedido = new PedidosModel();
       pedido.id = row["id"];
      pedido.nome = row["nome"];
      pedido.endereco = row["endereco"];
      pedido.pao_id = row["pao_id"];
      pedido.que_id = row["que_id"];
      pedido.ham_id = row["ham_id"];
      pedido.aco_id = row["aco_id"];
      pedido.pao_desc = row["pao_desc"];
      pedido.que_desc = row["que_desc"];
      pedido.ham_desc = row["ham_desc"];
      pedido.aco_desc = row["aco_desc"];

      ListaPedidos.push(pedido);
    }
    return ListaPedidos;
  }

  async deletarPedido(id) {
    const sql = "delete from tb_pedido where ped_id = ?";
    const values = [id];

    const result = await this.#DB.ExecutaComandoNonQuery(sql, values);

    return result;
  }
}

module.exports = PedidosModel;
