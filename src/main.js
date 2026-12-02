import { afficheretat , hiddetat ,affichagecartes } from "./ui.js";
import { chargerdata } from "./services/api.js";

let offset=10;

async function afficher() {
    afficheretat();
    try{
        
    const data=await chargerdata(offset);
    console.log(data);
     affichagecartes(data);}
    catch(error){
        console.error(error.message)
    }
    finally{ await new Promise(resolve=>setTimeout(resolve,1500));
        hiddetat();
    }
    
}
afficher();

