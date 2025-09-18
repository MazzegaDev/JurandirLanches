document.addEventListener("DOMContentLoaded", ()=> {
    const btnGravar = document.getElementById("gravar");

    btnGravar.addEventListener("click", gravar);

    function gravar(){
        let descInsumo = document.getElementById("descInsumo");
        let codInsumo = document.getElementById("selInsumo");

        let invalidos = [];

        if(descInsumo.value == " "){
            invalidos.push(descInsumo);
        }else{
            descInsumo.style.borderColor = "blue";
        }

        if(invalidos.length == 0){
            let obj = {
                descInsumo: descInsumo.value,
                codInsumo: codInsumo.value,
            }
            fetch("/lanchonete/cadastrarIng", {
                method: "POST",
                headers: {
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(obj)
            })
            .then((res)=>{
                return res.json();
            })
            .then((corpo)=>{
                alert(corpo.msg);
            })
        }else{
            alert("Verifique os campos destacados");
            invalidos.forEach(e => {
                e.style.borderColor = "red";
            });
        }
    }
})