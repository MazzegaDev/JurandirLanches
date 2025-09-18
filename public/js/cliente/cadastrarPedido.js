document.addEventListener("DOMContentLoaded", () => {
  const btnPedido = document.getElementById("btnPedido");
  btnPedido.addEventListener("click", pedido);

  function pedido() {
    let nomeCli = document.getElementById("nomeCli");
    let endeCli = document.getElementById("endeCli");
    let selPao = document.getElementById("selPao");
    let selQueijo = document.getElementById("selQueijo");
    let selHam = document.getElementById("selHam");
    let selAcom = document.getElementById("selAcom");

    let invalidos = [];
    if (nomeCli.value == " ") {
      invalidos.push(nomeCli);
    } else {
      nomeCli.style.borderColor = "blue";
    }
    if (endeCli.value == " ") {
      invalidos.push(endeCli);
    } else {
      endeCli.style.borderColor = "blue";
    }

    if(invalidos.length == 0){
        let obj = {
            nomeCli: nomeCli.value,
            endeCli: endeCli.value,
            selPao: selPao.value,
            selQueijo: selQueijo.value,
            selHam: selHam.value,
            selAcom: selAcom.value,
        }
        fetch("/cliente/fazerPedido", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(obj)
        })
        .then((res)=>{
            return res.json();
        })
        .then((corpo) =>{
            alert(corpo.msg);
        })
    }else{
        alert("Verifique os campos destacados");
        invalidos.forEach(e => {
            e.style.borderColor = "red";
        });
    }
}
});
