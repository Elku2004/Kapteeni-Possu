let painallus = document.querySelector("#possukuva");
let tallennus = localStorage.getItem("määrä");
let numero = tallennus;

if (numero !== "Null" ) {
    numero = Number(tallennus);
} 
else { (numero = 0); 
}

painallus.addEventListener("click", () => {
    numero ++ 
    console.log(numero);
    localStorage.setItem("määrä", numero);
});
