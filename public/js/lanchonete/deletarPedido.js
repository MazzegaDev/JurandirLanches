document.addEventListener("DOMContentLoaded", () => {
  const btnExcluir = document.querySelectorAll(".btn-excluir");

  for (let i = 0; i < btnExcluir.length; i++) {
    btnExcluir[i].addEventListener("click", excluir);
  }

  function excluir() {
    let id = this.dataset.id;
    if (confirm("Deseja realmente excluir?")) {
      fetch("/lanchonete/deletarPedido", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idPedido: id }),
      })
        .then((res) => {
          return res.json();
        })
        .then((corpo) => {
          alert(corpo.msg);
          if (corpo.ok) {
            window.location.reload();
          }
        });
    }
  }
});
