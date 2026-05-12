export function pozicio(lep1,lep2){
    const lep1Elem=document.getElementById("poz1")
    const lep2Elem=document.getElementById("poz2")

    let gombElem = document.getElementById("gomb")
    gombElem.addEventListener("click", function(){
        let lep1=lep1Elem.value
        let lep2=lep2Elem.value
        console.log(lep1,lep2)
        utesEllnorzese(lep1,lep2)
        if (lep1.length < 2 || lep2.length < 2);
        const eredmeny = utesEllenorzes(lep1, lep2);
        console.log("Ütésben van:", eredmeny);    
        
    })
}