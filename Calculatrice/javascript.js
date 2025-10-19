let ecran = document.querySelector(".bas");
let boutons = document.querySelectorAll(".buttons button");
boutons.forEach(bouton => {
    bouton.addEventListener("click", () =>{
        let valeur =bouton.textContent;
        if(valeur === "=") {
            try{
                ecran.value =eval(ecran.value);
            }catch{
                ecran.value = "Erreur";
            }
        }
        else if (valeur === "C"){
            ecran.value = "";
        } 
        else{
            ecran.value += valeur;
        }
    });
});