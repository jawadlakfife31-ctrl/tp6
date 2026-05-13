let div = document.getElementById("conteneur");

let p = document.getElementById("monParagraphe");


p.textContent = "Le texte a été modifié";


p.style.backgroundColor = "lightblue";
p.style.textAlign = "center";


div.addEventListener("click", function() {
    p.textContent = "Un clic a été détecté";
});