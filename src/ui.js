

export function afficheretat(){
    const etat=document.getElementById("etat");
    etat.textContent="chargement...";
}

export function hiddetat(){
   const etat=document.getElementById("etat");
   etat.classList.add("hidden") ;
}


