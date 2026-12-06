export function calculerKpis(liste){
   const valeurtotale=document.querySelector(".totale");
   const calcule=liste.reduce((somme,element)=>somme+(element.quantity*element.price),0);
   valeurtotale.textContent=`${calcule.toLocaleString()}DH`
    console.log(valeurtotale);

   const quantiteTotale=document.querySelector(".stock")
   quantiteTotale.textContent=liste.reduce((somme,element)=>somme+element.quantity,0) ;
    console.log(quantiteTotale.toLocaleString());


   const reference=document.querySelector(".reference");
   const filtre=liste.filter(element=>element.quantity!==0);
   reference.textContent=filtre.length;
  console.log(reference);

}