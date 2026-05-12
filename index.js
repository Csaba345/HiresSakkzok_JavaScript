import { HÍRESSAKKOZÓK } from "./adat.js";
import { rendezes } from "./fuggveny.js";
function megjelenites(lista) {
    const tableElem = document.querySelector("tbody")
    tableElem.innerHTML = ""
    lista.forEach((sakk) => {
        tableElem.innerHTML += `
            <tr>
                <td>${sakk.nev}</td>
                <td>${sakk.nemzetiseg}</td>
                <td>${sakk.gyozelmek_szama}</td>
            </tr>
        `
    })
}
megjelenites(HÍRESSAKKOZÓK)

rendezes(HÍRESSAKKOZÓK,megjelenites)