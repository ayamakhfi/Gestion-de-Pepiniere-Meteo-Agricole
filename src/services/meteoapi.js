

export async function getville(ville){
    try{
        const responce=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`);
        if(!responce.ok){
            throw new Error("Erreur lors de la recherche de la ville ")
        }

        const data=await responce.json();
        return data;
        // console.log("ville",data)
    }
    catch(error){
        console.error(error);
    }
}


// -----------------------------------meteo------------------------------

export async function getdata(ville){
     let result=await getville(ville);
     
      const lat=result.results[0].latitude;
      const lon=result.results[0].longitude;
      console.log(lat,lon)
     try{
        const responce=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation
`);
        if(!responce.ok){
            throw new Error("Erreur lors de la récupération de la météo ")
        }

        const data=await responce.json();
        return data;
        // return data;
    }
    catch(error){
        console.error(error);
    }
}

