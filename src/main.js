import { afficheretat , hiddetat ,affichagecartes ,listestock} from "./ui.js";
import { chargerdata ,addplante,suppression, modification,recuperer} from "./services/api.js";
import { regeximg,regexnom,regexprix,regexquantite,regexid,validation } from "./validation.js";
import { calculerKpis } from "./kpis.js";
import { getdata} from "./services/meteoapi.js";
import { gardeville, stockville } from "./storage.js";
import { pagination } from "./pagination.js";

let offset=10;

let nom="";
let categori="";
let tri="";
let order="";
let liste;

const empty=document.getElementById("empty");
const erreur=document.getElementById("error")

async function afficher() {
    afficheretat();
    try{
        
    const data=await chargerdata(nom,categori,tri,order);
    console.log("data",data)
    if(data.length===0){
      empty.classList.remove("hidden");
      return;
    }
   
  liste= alertstock(data);
  listestock(liste);
  console.log("liste",liste)
 
     const page=pagination(data);
     console.log("page",page);

     affichagecartes(page);
    calculerKpis(data);}
    catch(error){
        erreur.classList.remove("hidden")
    }
    finally{ await new Promise(resolve=>setTimeout(resolve,1500));
        hiddetat();
    }
    
}
afficher();



//  -----------------------alertstock----------------

function alertstock(list){
  const tableau=list.filter((element)=>element.quantity<=5).map((element)=>{
  let objet={name:element.name,
    quantity:element.quantity
  }
  return objet;
});
return tableau
}



// ----------------formulaire---------------
// --------------------formulaire-------------
const form=document.getElementById("form-plante");
// ---------------------------id---------------
// const inputid=form.querySelector("#id");
// const messageid=inputid.nextElementSibling;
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
const messageexposition=inputexposition.nextElementSibling;

// -------------------------------category----------------
const inputcategory=form.querySelector(`[name="catégorie"]`);
const messagecategory=inputcategory.nextElementSibling;


// ----------------watering----------------
const inputwatering=form.querySelector(`[name="arrosage"]`);
const messagewatering=inputwatering.nextElementSibling;



// ------------------------validation des champs----------------

  function validerformulaire(input,message,regex,erreur){
    input.addEventListener("input",()=>{
        validation(input,message,regex,erreur)
     
    });
  }

        //  validerformulaire(inputid,messageid,regexid,"ID invalide")
        validerformulaire(inputnom,messagenom,regexnom,"Nom invalide")
        validerformulaire(inputquantite,messagequantite,regexquantite,"forme invalide")
        validerformulaire(inputprix,messageprix,regexprix,"forme invalide")
       validerformulaire(inputimg,messageimg,regeximg,"forme invalide")
  
    
    


  let type="ajouter";
  let id=null;


// ----------------submit------------
  form.addEventListener("submit",async (e)=>{
    e.preventDefault();

    // console.log("click")
 

    // const verification=(validation(inputid,messageid,regexid,"ID invalide")&&
       const verification= (validation(inputnom,messagenom,regexnom,"Nom invalide")&&
        validation(inputquantite,messagequantite,regexquantite,"forme invalide")&&
        validation(inputprix,messageprix,regexprix,"forme invalide")&&
       validation(inputimg,messageimg,regeximg,"forme invalide"));

      //  console.log(verification);
     if(!verification)return;
     if(inputexposition.value==="" || inputcategory.value==="" || inputwatering.value===""){
         messageexposition.textContent="choisi un type";
         messagecategory.textContent="choisi un type";
         messagewatering.textContent="choisi un type";

       return;  
     }
     
     if(type==="ajouter")
      {id=`PLT-${Date.now()}`;}
     

    let nouvelleplante={id:id,
        name:inputnom.value,
        scientificName:inputscientifique.value,
        category:inputcategory.value,
        exposition:inputexposition.value,
        watering:inputwatering.value,
        quantity:Number(inputquantite.value),
        price:Number(inputprix.value),
        image:inputimg.value
    }

    // console.log("nouveau",nouvelleplante);

   if(type==="ajouter"){
   const result=await addplante(nouvelleplante);
     if(result){
      form.reset();
      afficher();}
   }

    else if(type==="modification"){
      // console.log("ID :", inputid.value);
console.log("Plante envoyée :", nouvelleplante);
      const change=await modification(id,nouvelleplante);
      console.log("Plante retournée :", change);
      if(change){
        form.reset();
        afficher();
        type="ajouter";
        id=null;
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
    id=choix.id;

    

    type="modification";

})



// ---------------------supprimer-----------------
grid.addEventListener("click",async(e)=>{
    const button=e.target.closest('[data-action="supprimer"]');
    if(!button)return;

    
    const carte=button.dataset.id;
    // console.log(carte);
    const note=document.getElementById("notification")
      const confirmation=confirm("vouler-vous vraiment supprimer cette plante")
      if(confirmation){
       const resultat=await suppression(carte) ;
       console.log("a",resultat)
       if(resultat){
         note.classList.remove("hidden");
         afficher();
         setTimeout(()=>{
          note.classList.add("hidden")
          
         },10000);
        
       }
      }

})

// ------------------recherche--------------

      // ------------------debouce---------
        function debouce(funct,delay=500){
            let timeout;
            return function(...args){
           clearTimeout(timeout);
          timeout=setTimeout(()=>
          funct(...args),delay);
      };
      }

   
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
    // console.log(categori);
    const filt=await chargerdata(nom,categori,tri,order)
    affichagecartes(filt);
    calculerKpis(filt);
   })


   // -----------------------trier---------------
const trier=document.getElementById("tri");
 trier.addEventListener("change",async()=>{
    //  console.log("click");
    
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
const pluie=document.querySelector("#pluie");
const texte=document.querySelector(".texte");
const erreurMeteo=document.getElementById("erreurmeteo")

const ville=document.getElementById("ville")

 const ancienne=gardeville();
 
let lieu=ancienne;
if (ancienne){
 async function garde(lieu){
  stockville(lieu);
  console.log(lieu);
  try{
    erreurMeteo.classList.add("hidden")
  const data=await getdata(lieu);
  console.log("lieu",data)
 if(!data){
  throw new Error ("Données météo indisponibles.")
 }
  
  

  vent.textContent=`${data.current.wind_speed_10m}Km/h`;
  humidété.textContent=`${data.current.relative_humidity_2m}%`;
  temperature.textContent=`${data.current.temperature_2m}°C`;
  pluie.textContent=`${data.daily.precipitation_probability_max}%`
    lieux.textContent=lieu; 

    if(data.current.weather_code===0){
   texte.textContent="Ciel clair";}
  else if(data.current.weather_code>=1 && data.current.weather_code<=3){
   texte.textContent="Nuageux ";}
   else if(data.current.weather_code>=45 && data.current.weather_code<=48){
   texte.textContent="Brouillard ";}

   else if(data.current.weather_code>=51 && data.current.weather_code<=67){
   texte.textContent="Pluie  ";}

   else if((data.current.weather_code>=71 && data.current.weather_code<=77)||
  (data.current.weather_code>=85 && data.current.weather_code<=86)){
   texte.textContent="Neige";}

   else if(data.current.weather_code>=80 && data.current.weather_code<=82){
   texte.textContent="Averses ";}

   else if(data.current.weather_code>=95 && data.current.weather_code<=99){
   texte.textContent="Orage ";}

   else{texte.textContent="Conditions inconnues";}}
   catch(error){
      erreurMeteo.textContent=error.message;
      erreurMeteo.classList.remove("hidden");
   }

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





