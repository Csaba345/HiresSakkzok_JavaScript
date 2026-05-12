
export function rendezes(HÍRESSAKKOZÓK,megjelenites){
    let novekvoElem = document.getElementById("növekvö")
    let csokenoElem = document.getElementById("csökkenö")
    let buttonElem = document.getElementById("rendezesButton")
console.log(novekvoElem)
    novekvoElem.addEventListener("click",function(){
        HÍRESSAKKOZÓK.sort((a, b) => a.gyozelmek_szama - b.gyozelmek_szama)
        console.log(HÍRESSAKKOZÓK)
        megjelenites(HÍRESSAKKOZÓK)
    })
console.log(csokenoElem)
    csokenoElem.addEventListener("click",function(){
        HÍRESSAKKOZÓK.sort((a, b) => b.gyozelmek_szama - a.gyozelmek_szama)
        megjelenites(HÍRESSAKKOZÓK)
    })

   buttonElem.addEventListener("click",function(){
        HÍRESSAKKOZÓK.sort((a))
    }) 
}