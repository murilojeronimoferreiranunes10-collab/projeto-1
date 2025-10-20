//FUNÇÃO TROCAR
function trocar(cor){
    document.body.style.background=cor;
}

//FUNÇÃO SLIDESHOW

let imagens=[
    "src/assets/GAME0.jpg",
    "src/assets/GAME1.jpg",
    "src/assets/GAME2.jpg"
]

//DECLARANDO AS VARIAVEIS

let i=0;
let tempo = 5000; //milisegundos

//função

function slideShow(){
    document.getElementById("image").src=imagens[i];
    i++;
    if(i == imagens.length){
        i=0;
    }
    setTimeout(slideShow,tempo)
}
slideShow();
