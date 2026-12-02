

// -------------------------regex-----------------------

export const regexnom=/^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
export const regexquantite=/^\d+$/;
export const regexprix=/^\d+([.,]\d{1,2})?$/;
export const regeximg=/^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i;
export const regexid=/^\d{3}$/;


export function validation(input,message,regex,erreur){
    if(input.value===" "){
        message.textContent="Ce champ est obligatoire";
        input.classList.remove("border-green-500");
        input.classList.add("border-red-500");
        
        return false;
    }

    if(!regex.test(input.value.trim())){
        message.textContent=erreur;
        input.classList.remove("border-green-500"); 
        input.classList.add("border-red-500");
        
        return false;
    }

    message.textContent="";
    input.classList.remove("border-red-500");
    input.classList.add("border-green-500");
  
    return true;
    
}


