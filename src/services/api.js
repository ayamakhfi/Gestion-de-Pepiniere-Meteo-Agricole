

export async function chargerdata(nom,categori,tri,order){
      let url="http://localhost:3000/plants"

      console.log("Paramètres reçus :",nom,categori);

    // ---------------filter---------------
           if(categori!==""){
            url+=`?category=${categori}`;}
 //   --------------recherche------------
           if(nom!==""){
               if(categori!==""){
             url+=`&name=${nom}`;}
             else{
            url+=`?name=${(nom)}`;
            }
            }
         // ---------------tri-----------------
           if(tri!==""){
               if(categori!==""||nom!==""){
                 url+=`&_sort=${tri}&_order=${order}`;
               }

               else{
            url+=`?_sort=${tri}&_order=${order}`;}
           }
    

    try{
        console.log(url)
        const responce=await fetch(url);

    if(!responce.ok){
        throw new Error(`HTTP.error:{response status}`);
    }

    const data=await responce.json();
    console.log(data.length);
    return data;
    }

   catch(error){console.error(error.message);}
}

const apimeteo="https://www.meteosource.com/documentation#tag/weather/GET/point";

// const url=http://localhost:3000/plants?_limit=10&_offset=${offset}

// ----------------------post------------------
export async function addplante(nouvelleplante){
    try{
    const responce=await fetch("http://localhost:3000/plants",{
        method: "POST" ,
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(nouvelleplante)
    });

    if(!responce.ok){
      throw new Error(`Erreur lors de l'ajouter`)
    }

    const data=await responce.json();
    
    return data;
    

  }
  catch(error){
    console.error(error);
  }
}


// ---------------------DELETE--------
 export async function suppression(id){
    try{
        const responce=await fetch(`http://localhost:3000/plants/${id}`,{
        method:"DELETE" });

    if(!responce.ok){
        throw new Error("Erreur lors de suppression");
    } 
    return true;
 }
 catch(error){
    console.error(error);
 }
}

// --------------------modifier-----------
export async function modification(id, plante){
    try{
        const responce=await fetch(`http://localhost:3000/plants/${id}`,{
            method:"PUT",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(plante)
        });

        if(!responce.ok){
            throw new Error("Error lors de la modification")
        }

        const data=await responce.json(plante);
        return data;
    }

    catch(error){console.error(error)}
}

// -------------------recuperer le plante----------------
export async function recuperer(id){
    try{
        const responce=await fetch(`http://localhost:3000/plants/${id}`);
        if(!responce.ok){
            throw new Error("Error lors de la récupération");
        }
        const data=await responce.json();
        return data;
    }
    catch(error){
        console.error(error);
    }
}