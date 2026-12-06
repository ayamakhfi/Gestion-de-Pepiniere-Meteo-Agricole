

export function afficheretat(){
    const etat=document.getElementById("etat");
    console.log(etat);
    etat.textContent="chargement...";
    etat.classList.remove("hidden");
}

export function hiddetat(){
   const etat=document.getElementById("etat");
   console.log(etat)
   etat.classList.add("hidden") ;
}


export function affichagecartes(list){
    const grid=document.getElementById("grid-plantes");
    grid.replaceChildren();
       list.forEach(element => {
    const carte=document.createElement("article");
    carte.className="w-full max-w-[280px] overflow-hidden rounded-2xl border border-[#EAE3DC] bg-white/70 shadow-sm transition hover:-translate-y-1 hover:shadow-md";
   
    // --------------------x--------------------
    const supprimer=document.createElement("span");
    supprimer.className="text-sm text-[#80502F] cursor-pointer";
    supprimer.textContent="x";
    supprimer.dataset.action="supprimer";
    supprimer.dataset.id=element.id;

    // --------------------------...--------------------
  const modifier=document.createElement("span");
    modifier.className="text-lg cursor-pointer";
    modifier.textContent="...";
    modifier.dataset.action="modifier";
    modifier.dataset.id=element.id;

    // --------------------div---------------
   const top=document.createElement("div");
   top.className="flex items-center justify-between px-3 pt-1 pb-2";
   top.append(supprimer,modifier);


//    -------------------img-----------------
  const img=document.createElement("img");
  img.className=" rounded-xl h-[115px] w-[230px] max-w-full object-cover";
  img.src=element.image;
  img.alt=element.name;

//   -------------------stock critique--------
const limit=document.createElement("span")
limit.className=" absolute top-3 right-2 text-red-500 rounded-full bg-white px-2 py-1 text-xm font-bold hidden";
limit.textContent="Stock critique";


if(element.quantity<=5){
   limit.classList.remove("hidden");
}


  const cadre=document.createElement("div");
  cadre.className=" relative px-3 flex justify-center";

  cadre.append(img,limit);

//   ------------------name------------
   const nom=document.createElement("h3");
   nom.className="text-lg font-bold mb-2";
   nom.textContent=element.name;

// ----------------------category-------------
   const category=document.createElement("span");
   category.className="rounded-full bg-[#82966A] px-2 py-1 text-xm font-bold text-ink";
   category.textContent=element.category;

// -------------------name+category------------
   const zone=document.createElement("div");
   zone.className="flex items-center justify-between gap-2";
     zone.append(nom,category);


    // --------------------quantite-----------
    const Stock=document.createElement("p");
   Stock.className="flex items-center gap-2 mb-3";
   Stock.textContent="Stock"; 
   
   const quantite=document.createElement("span");
   
   quantite.textContent=`${element.quantity}Unités`;

   const zonequantite=document.createElement("div");
   zonequantite.className="flex items-center justify-between text-sm mb-2";
   zonequantite.append(Stock,quantite);

//    ---------------------prix-----------------

      const prix=document.createElement("p");
   prix.className="flex items-center gap-2 mb-3";
   prix.textContent="prix"; 
   
   const price=document.createElement("span");
   
   price.textContent=`${element.price}DH`;

   const zoneprice=document.createElement("div");
   zoneprice.className="flex items-center justify-between text-sm mb-3";
   zoneprice.append(prix,price);

//    ---------------------button---------------
   const button=document.createElement("button");
   button.className="w-full rounded-full bg-[#80502F] px-4 py-2 text-sm text-white transition hover:bg-[#5F3820]";
   button.textContent="Voir détails";

//    -------------------------------------------
   const div=document.createElement("div");
   div.className="p-3";

   div.append(zone,zonequantite,zoneprice,button);

   carte.append(top,cadre,div);
   grid.appendChild(carte);

});
}

// ------------alertstock--------------
export function listestock(list){
   const groupe=document.getElementById("groupe");
   groupe.className=("mb-2")
list.forEach(element => {
   const alert=document.createElement("p");
   alert.className=("text-xl text-[#80502F] mb-1")
   const unites=document.createElement("p");
   unites.className=("text-lg text-red-500");
  alert.textContent=`-${element.name} en stock faible`;
  unites.textContent=`(${element.quantity}unités)`;
  groupe.append(alert,unites)
});

}



