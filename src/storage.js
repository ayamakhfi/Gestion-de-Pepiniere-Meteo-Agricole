export function stockville(arr){
    localStorage.setItem("ville",JSON.stringify(arr));
}

export function gardeville(){
    return JSON.parse(localStorage.getItem("ville"));
}