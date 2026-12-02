import { afficheretat , hiddetat ,affichagecartes} from "./ui.js";
import { chargerdata ,addplante,suppression} from "./services/api.js";
import { regeximg,regexnom,regexprix,regexquantite,regexid,validation } from "./validation.js";
import { calculerKpis } from "./kpis.js";

let offset=10;

async function afficher() {
    afficheretat();
    try{
        
    const data=await chargerdata();
    console.log(data);
     affichagecartes(data);
    calculerKpis(data);}
    catch(error){
        console.error(error.message)
    }
    finally{ await new Promise(resolve=>setTimeout(resolve,1500));
        hiddetat();
    }
    
}
afficher();

// ----------------formulaire---------------
// --------------------formulaire-------------
const form=document.getElementById("form-plante");
// ---------------------------id---------------
const inputid=form.querySelector("#id");
const messageid=inputid.nextElementSibling;
// -------------nom------------------
const inputnom=form.querySelector("#name");
const messagenom=inputnom.nextElementSibling;

// ---------------------scientifiquename--------------
const inputscientifique=form.querySelector("#Scientificname");


// ------------------------quantité---------------------------
const inputquantite=form.querySelector("#quantite");
const messagequantite=inputquantite.nextElementSibling;

// console.log(inputquantite);
// console.log(messagequantite);

// --------------------------------prix-----------------------
const inputprix=form.querySelector("#prix");
const messageprix=inputprix.nextElementSibling;

// ----------------------------image------------------------------
const inputimg=form.querySelector("#img");
const messageimg=inputimg.nextElementSibling;


// -----------------------exposition--------------
const inputexposition=form.querySelector(`[name="Exposition"]`);

// -------------------------------category----------------
const inputcategory=form.querySelector(`[name="catégorie"]`);
// ----------------watering----------------
const inputwatering=form.querySelector(`[name="arrosage"]`);

// ------------------------validation des champs----------------

  function validerformulaire(input,message,regex,erreur){
    input.addEventListener("input",()=>{
        validation(input,message,regex,erreur)
     
    });
  }

         validerformulaire(inputid,messageid,regexid,"ID invalide")
        validerformulaire(inputnom,messagenom,regexnom,"Nom invalide")
        validerformulaire(inputquantite,messagequantite,regexquantite,"forme invalide")
        validerformulaire(inputprix,messageprix,regexprix,"forme invalide")
       validerformulaire(inputimg,messageimg,regeximg,"forme invalide")
  
// ----------------submit------------
  form.addEventListener("submit",async (e)=>{
    e.preventDefault();

    console.log("click")

    const verification=(validation(inputid,messageid,regexid,"ID invalide")&&
        validation(inputnom,messagenom,regexnom,"Nom invalide")&&
        validation(inputquantite,messagequantite,regexquantite,"forme invalide")&&
        validation(inputprix,messageprix,regexprix,"forme invalide")&&
       validation(inputimg,messageimg,regeximg,"forme invalide"));

       console.log(verification);
     if(!verification)return;
     


    let nouvelleplante={id:inputid.value,
        name:inputnom.value,
        scientificName:inputscientifique.value,
        category:inputcategory.value,
        exposition:inputexposition.value,
        watering:inputwatering.value,
        quantity:Number(inputquantite.value),
        price:Number(inputprix.value),
        image:inputimg.value
    }

    console.log(nouvelleplante);

   try{
   const result=await addplante(nouvelleplante);
     if(result){
      form.reset();
      afficher();
     }}
     catch(error){
      console.error(error)
     }
  })


// ----------------------modifier--------------------
const grid=document.getElementById("grid-plantes");
// grid.addEventListener("click",(e)=>{
//     const modifier=e.target.closest('[data-action="modifier"]');
//     const carte=
// })

// ---------------------supprimer-----------------
grid.addEventListener("click",async(e)=>{
    const button=e.target.closest('[data-action]');
    if(!button)return;
    const carte=button.dataset.id;
    console.log(carte);
    
      const confirmation=confirm("vouler-vous vraiment supprimer cette plante")
      if(confirmation){
       const resultat=await suppression(carte) ;
       console.log("a",resultat)
       if(resultat){
        alert("Plante supprimée");
        afficher();
       }
      }

})