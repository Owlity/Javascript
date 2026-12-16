let handlekurv = [];
const knapper = document.querySelectorAll(".kjopKnapp");
const container = document.getElementById("produktContainer");

for (let produkt of produkter) {



    container.innerHTML += ` 

        <div class="produktkort" data-id="${produkt.id}">
            <img class="popuppp" src="${produkt.bilde}" alt="${produkt.navn}"> 

            <h2>${produkt.navn}</h2> 

            <p>${produkt.pris} kr</p> 

            

        </div> 

    `;

}

// const popup = document.getElementById("popup");

// const popupIMG = document.getElementById("popupIMG");

// const close = document.querySelector(".close");

// document.querySelectorAll(".ContIMG").forEach(img => {

//     img.addEventListener("click", () => {

//         popupIMG.src = img.src;

//         popup.style.display = "flex";

//     });

// });

// close.addEventListener("click", () => {

//     popup.style.display = "none";

// });

// popup.addEventListener("click", (event) => {

//     if (event.target === popup) {

//         popup.style.display = "none";

//     }

// });

// document.addEventListener("keydown", (event) => {

//     if (event.key === "Escape") {

//         popup.style.display = "none";

//     }

// });

// function add_item(item) {
//     handlekurv.push(item)
//     console.log(popupIMG.src)
// }



const popup = document.getElementById("popup");
const popupIMG = document.getElementById("popupIMG");
const close = document.querySelector(".close");

document.querySelectorAll(".popuppp").forEach(img => {

    img.addEventListener("click", () => {

        popupIMG.src = img.src;

        const kort = img.closest(".produktkort");
        document.getElementById("carterhere").dataset.id = kort.dataset.id;
        document.getElementById("popupNavn").textContent = kort.querySelector("h2").textContent;
        document.getElementById("popupPris").textContent = kort.querySelector("p").textContent;

        popup.style.display = "flex";

    });

});

close.addEventListener("click", () => {

    popup.style.display = "none";

});
popup.addEventListener("click", (event) => {

    if (event.target === popup) {

        popup.style.display = "none";

    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        popup.style.display = "none";

    }

});

document.querySelectorAll(".kjopKnapp").forEach(knapp => {

    knapp.addEventListener("click", () => {

        let id = Number(knapp.dataset.id);

        let valgtProdukt = produkter.find(
            produkt => produkt.id === id
        );

        console.log("Du valgte:", valgtProdukt);

        handlekurv.push(valgtProdukt);
        oppdaterAntall();

    });

});
function oppdaterAntall() {
    document.getElementById("antallKurv").textContent = handlekurv.length;
}
function visHandlekurv() {
    const liste = document.getElementById("kurvListe");
    liste.innerHTML = "";

    for (let produkt of handlekurv) {
        liste.innerHTML += `<p>${produkt.navn} - ${produkt.pris} kr</p>`;
    }

    let total = 0;

    for (let produkt of handlekurv) {
        total = total + produkt.pris;
    }
    document.getElementById("totalPris").textContent = "Totalt: " + total + " kr";
}
const kurvPopup = document.getElementById("kurvPopup");
document.getElementById("kurvKnapp").addEventListener("click", (event) => {
    event.preventDefault();
    visHandlekurv();
    kurvPopup.style.display = "flex";
});
document.getElementById("lukkKurv").addEventListener("click", () => {
    kurvPopup.style.display = "none";
});
function visProdukter(liste) { 
    container.innerHTML = ""; 
    for (let produkt of liste) { 
        container.innerHTML += ` 
            <div class="produktkort"> 
                <h2>${produkt.navn}</h2> 
                <img class="ContIMG"  src="${produkt.bilde}"  alt="${produkt.navn}" 
                > 
                <p>${produkt.pris} kr</p>
            </div> 
        `; 
    } 
} 
function visProdukter(liste) {

    container.innerHTML = "";

    for (let produkt of liste) {

        container.innerHTML += `
            <div class="produktkort">

                <h2>${produkt.navn}</h2>

                <img
                    class="ContIMG"
                    src="${produkt.bilde}"
                    alt="${produkt.navn}"
                >
                <p>${produkt.pris} kr</p>
            </div>
        `;
    }
}


visProdukter(produkter);
sokefelt.addEventListener("input", () => {
    let sok = sokefelt.value.toLowerCase();
    let resultat = produkter.filter(produkt =>
        produkt.navn.toLowerCase().includes(sok)
    );
    if (resultat.length === 0) {
        container.innerHTML = "<p>Ingen produkter funnet.</p>";
    } else {
        visProdukter(resultat);
    }
});

const filterKnapper = document.querySelectorAll(".filterKnapp");
filterKnapper.forEach(knapp => {

knapp.addEventListener("click", () => {

let kategori = knapp.dataset.kategori;

if (kategori === "Alle") {

visProdukter(produkter);

}

else {

let filtrerteProdukter = produkter.filter(

produkt => produkt.kategori === kategori

);

visProdukter(filtrerteProdukter);

}

});

});