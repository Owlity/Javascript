let handlekurv = [];
const container = document.getElementById("produktContainer");

for (let produkt of produkter) {



    container.innerHTML += ` 

        <div class="produktkort"> 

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

knapper.forEach(knapp => { 

 

    knapp.addEventListener("click", () => { 

 

        console.log("Knappen ble trykket"); 

 

    }); 

 

}); 