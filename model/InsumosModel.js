const DB = require("../utils/dataBase");

class InsumosModel {
  #InsumoId;
  #InsumoDesc;
  #db;

  get insumoId() {
    return this.#InsumoId;
  }
  set insumoId(id) {
    this.#InsumoId = id;
  }

  get insumoDesc() {
    return this.#InsumoDesc;
  }
  set insumoDesc(desc) {
    this.#InsumoDesc = desc;
  }

  constructor(insumoId, insumoDesc) {
    this.#db = new DB();
    this.#InsumoId = insumoId;
    this.#InsumoDesc = insumoDesc;
  }

  async listarPao() {
    const sql = "select * from tb_pao";
    const rows = await this.#db.ExecutaComando(sql);
    let lista = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      let pao = new InsumosModel();
      pao.insumoId = row["pao_id"];
      pao.insumoDesc = row["pao_descricao"];
      lista.push(pao);
    }
    return lista;
  }
  async listarQueijo() {
    const sql = "select * from tb_queijo";
    const rows = await this.#db.ExecutaComando(sql);
    let lista = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      let queijo = new InsumosModel();
      queijo.insumoId = row["que_id"];
      queijo.insumoDesc = row["que_descricao"];
      lista.push(queijo);
    }
    return lista;
  }
  async listarHamburguer() {
    const sql = "select * from tb_hamburguer";
    const rows = await this.#db.ExecutaComando(sql);
    let lista = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      let ham = new InsumosModel();
      ham.insumoId = row["ham_id"];
      ham.insumoDesc = row["ham_descricao"];
      lista.push(ham);
    }
    return lista;
  }
  async listarAcompanhamento() {
    const sql = "select * from tb_acompanhamento";
    const rows = await this.#db.ExecutaComando(sql);
    let lista = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      let aco = new InsumosModel();
      aco.insumoId = row["aco_id"];
      aco.insumoDesc = row["aco_descricao"];
      lista.push(aco);
    }
    return lista;
  }
}

module.exports = InsumosModel;
