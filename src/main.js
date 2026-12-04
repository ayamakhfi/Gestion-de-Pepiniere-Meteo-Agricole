import { afficheretat , hiddetat ,affichagecartes} from "./ui.js";
import { chargerdata ,addplante,suppression, modification,recuperer} from "./services/api.js";
import { regeximg,regexnom,regexprix,regexquantite,regexid,validation } from "./validation.js";
import { calculerKpis } from "./kpis.js";
import { getdata, getville} from "./services/meteoapi.js";
import { gardeville, stockville } from "./storage.js";

let offset=10;

let nom="";
let categori="";
let tri="";
let order="";


async function afficher() {
    afficheretat();
    try{
        
    const data=await chargerdata(nom,categori,tri,order);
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
  



  let type="ajouter";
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

   if(type==="ajouter"){
   const result=await addplante(nouvelleplante);
     if(result){
      form.reset();
      afficher();}
   }

    else if(type==="modification"){
      console.log("ID :", inputid.value);
console.log("Plante envoyée :", nouvelleplante);
      const change=await modification(inputid.value,nouvelleplante);
      console.log("Plante retournée :", change);
      if(change){
        form.reset();
        afficher();
        type="ajouter";
      }
    }
  })
    
 


// ----------------------modifier--------------------
const grid=document.getElementById("grid-plantes");
grid.addEventListener("click",async (e)=>{
    const modifier=e.target.closest('[data-action="modifier"]');
    if(!modifier)return;
    const carte=modifier.dataset.id;
    const choix=await recuperer(carte);
    if(!choix)return;
  //  ------------les information du carte---------
    inputnom.value=choix.name;
    inputscientifique.value=choix.scientificName;
    inputcategory.value=choix.category;
    inputexposition.value=choix.exposition;
    inputwatering.value=choix.watering;
    inputquantite.value=Number(choix.quantity);
    inputprix.value=Number(choix.price);
    inputimg.value=choix.image;

    inputid.value=choix.id;

    type="modification";

})



// ---------------------supprimer-----------------
grid.addEventListener("click",async(e)=>{
    const button=e.target.closest('[data-action="supprimer"]');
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

// ------------------recherche--------------
//  async function search(text){
//     nom=text;
//     const searchname= await chargerdata(nom);
//     affichagecartes(searchname)
//   }
      // ------------------debouce---------
        function debouce(funct,delay=500){
            let timeout;
            return function(...args){
           clearTimeout(timeout);
          timeout=setTimeout(()=>
          funct(...args),delay);
      };
      }

    const count=debouce(search,500);
const recherche=document.getElementById("recherche");
   recherche.addEventListener("input",debouce(async()=>{
    
     nom=recherche.value.trim();
        const searchname= await chargerdata(nom,categori,tri,order);
    affichagecartes(searchname)},500))

    // ----------------filter----------------
 const filter=document.getElementById("filter");
   filter.addEventListener("change",async()=>{
     console.log("click");
    categori=filter.value;
    console.log(categori);
    const filt=await chargerdata(nom,categori,tri,order)
    affichagecartes(filt);
    calculerKpis(filt);
   })


   // -----------------------trier---------------
const trier=document.getElementById("tri");
 trier.addEventListener("change",async()=>{
     console.log("click");
    
    let choix= trier.value;
    if(choix==="name-asc"){
       tri="name";
        order="asc"
    }
    else if(choix==="name-desc"){
      tri="name"
      order="desc"
    }
    else if(choix==="price-asc"){
      tri="price"
      order="asc"
    }
    else if(choix==="price-desc"){
      tri="price"
      order="desc"
    }
    else if(choix==="quantity-asc"){
      tri="quantity"
      order="asc"
    }
    else {
      tri="quantity"
      order="desc"
    }
         const liste=await chargerdata(nom,categori,tri,order);
         affichagecartes(liste);
         calculerKpis(liste);

 });


// ---------meteo-----------------------

const vent=document.querySelector(".vent");
const humidété=document.querySelector(".humidété");
const temperature=document.querySelector(".temperature ");
const lieux=document.querySelector(".lieux ");

const ville=document.getElementById("ville")

 const ancienne=gardeville();
 
let lieu=ancienne;
if (ancienne){
 async function garde(lieu){
  stockville(lieu);
  console.log(lieu);
  const data=await getdata(lieu);
  console.log("lieu",data)

  vent.textContent=`${data.current.wind_speed_10m}Km/h`;
  humidété.textContent=`${data.current.precipitation}mm`;
  temperature.textContent=`${data.current.temperature_2m}°C`;
    lieux.textContent=lieu; 
 }

 garde(lieu);}

ville.addEventListener("change",async()=>{
   
    lieu=ville.value;

  stockville(lieu);
  console.log(lieu);
  const data=await getdata(lieu);
  console.log("lieu",data)

  vent.textContent=`${data.current.wind_speed_10m}Km/h`;
  humidété.textContent=`${data.current.precipitation}mm`;
  temperature.textContent=`${data.current.temperature_2m}°C`;
    lieux.textContent=lieu; 

})






