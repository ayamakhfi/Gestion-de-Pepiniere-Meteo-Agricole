import { affichagecartes } from "./ui.js";

let pageactuelle=1;
export function pagination(list){
    
    const debut=(pageactuelle-1)*8;
    const pageliste=list.slice(debut,debut+8);
    // affichagecartes(pageliste)
    const totalPages=Math.ceil(list.length/8) //8 le nombre des cartes dans la page

    // -------------------afficher la pagination-------------
    const casier =document.getElementById("pagination");
      casier.innerHTML="";

    const precedent=document.createElement("button");
    precedent.textContent="Précédent";
    precedent.className=("px-4 py-2 rounded-lg bg-[#EAE3DC] text-[#34452A] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition")
    if(pageactuelle===1){
    precedent.disabled=true;}

    //ecouteur
    precedent.addEventListener("click",()=>{
        pageactuelle--;
       affichagecartes(pagination(list));
    });

    casier.append(precedent);

    for(let i=1;i<=totalPages;i++){
        const number=document.createElement("button");
        number.textContent=i;
        number.className=("px-4 py-2 rounded-lg bg-[#EAE3DC] text-[#34452A] hover:bg-[#82966A] hover:text-white");

        if(pageactuelle===i){
             number.classList.remove("bg-[#EAE3DC]");
        number.classList.add("bg-[#82966A]");
        }

    number.addEventListener("click",()=>{
        pageactuelle=i;
       
        console.log("click")
        affichagecartes(pagination(list))
    });
     casier.append(number)
    }


    const suivant=document.createElement("button");
    suivant.textContent="Suivant";
    suivant.className=("px-4 py-2 rounded-lg bg-[#EAE3DC] text-[#34452A] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition")
    if(pageactuelle===totalPages){
     suivant.disabled=true;
    }
    //ecouteur
    suivant.addEventListener("click",()=>{
        pageactuelle++;
        affichagecartes(pagination(list));
    })

    casier.append(suivant);
    return pageliste;
}