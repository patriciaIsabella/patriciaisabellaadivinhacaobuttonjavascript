let botao1 = document.getElementById("botao1");
let contador = document.getElementById("contador");

botao1.onclick = function(){
    let numero =document.getElementById("contador");
    numero.value = parseInt(numero.value)+1; 

}

let botao2 = document.getElementById("botao2");
botao2.onclick = function(){
    let numero1 =document.getElementById("contador");

    if(numero1.value > 0){
        numero1.value = parseInt(numero1.value)-1;
       
} else{
    alert("valor esta em 0");
}
}
//parte 2 do exercicio
let campodeentrada =document.getElementById("input1");
let caracteres = document.getElementById("caracteres");
let paragrafo= document.getElementById("paragrafo");
campodeentrada.onkeydown= function(event){
    if(event.key === "Enter" ){
        let novoParagrafo = document.createElement("p");
        paragrafo.appendChild(novoParagrafo);
        novoParagrafo.innerText = campodeentrada.value;
        caracteres.innerText = campodeentrada.value;
        campodeentrada.value = "";
        caracteres.innerText = 0;
    }

} 
campodeentrada.addEventListener("input", function () {
    let semespaço = campodeentrada.value.replace(/\s/g, '');
    caracteres.innerText = semespaço.length;

});
let botao3 = document.getElementById("botao3");
let tipoLista = document.getElementById("tipoLista");
let containerLista = document.getElementById("containerLista");

botao3.onclick = function(){
    let lista = tipoLista.value;
    let novaLista = document.createElement(lista);
    for (let i=1; i<=3; i++){
        let itemLista= document.createElement("li");
        itemLista.innerText ="item "+i;
        novaLista.appendChild(itemLista);
        
    }
containerLista.appendChild(novaLista);
}





 let botao4 = document.getElementById("botao4");
 botao4.onclick = function() {
    contador.value = 0;
    campodeentrada.value="";
    paragrafo.innerHTML = "";
    caracteres.innerHTML= 0;


 }