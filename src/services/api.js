export async function chargerdata(){
    try{
        const responce=await fetch("http://localhost:3000/plants");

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
