function loadImages(category) { //dichiaro la funzione con il parametro che verrà usato per l'API

    const cards = document.querySelectorAll(".card-box") //seleziono tutte le card

    cards.forEach(card => { //ciclo le card e le rimuovo
        card.remove()
    })

    fetch("https://api.pexels.com/v1/search?query=" + category, { //esegui il fetc su quell'API usando la category che passi alla funzione come parametro
        headers: { // oggetto del fetch che serve per passare delle intestazioni alla chiamata
            "Authorization": "SZuuxpHresv7GP5vPSSGKulr7QQCIPWNvcJTgx6MgMuqkB0vNMMo9sdh"
        }

    })
        .then(response => { //esecuzione e risultato del fetch

            if (response.ok) {
                return response.json();
            } else {
                throw new Error("Non siamo riusciti a reperire i dati");
            }
        }).then(jsonResponse => { //recupero il body della response
            const row = document.querySelector("#card-container");
            console.log(row)
            jsonResponse.photos.forEach(image => {
                const col = document.createElement("div");
                col.className = "col-lg-4 col-md-6 col-xl-3 card-box";


                const card = document.createElement("div");
                card.className = "card";
                const cardImg = document.createElement("img");
                cardImg.className = "card-img-top";
                cardImg.src = image.src.medium;

                const cardBody = document.createElement("div");
                cardBody.className = "card-body";
                const cardTitle = document.createElement("h5");
                cardTitle.className = "card-title";
                cardTitle.innerText = "Lorem Ipsum";
                const cardText = document.createElement("p");
                cardText.className = "card-text";
                cardText.innerText = "This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.";

                const divviewButton = document.createElement("div");
                divviewButton.className = "d-flex justify-content-between align-items-center";
                const buttonGroup = document.createElement("div")
                buttonGroup.className = "btn-group";
                const viewButton = document.createElement("button");
                viewButton.innerText = "View";
                viewButton.className = "btn btn-sm btn-outline-secondary";
                viewButton.onclick = () => {

                }

                const hideButton = document.createElement("button");
                hideButton.innerText = "Hide";
                hideButton.className = "btn btn-sm btn-outline-secondary";
                hideButton.onclick = () => {

                    card.remove()
                }

                const small = document.createElement("small")
                small.className = "text-muted";
                small.innerText = image.id


                buttonGroup.append(viewButton, hideButton)
                divviewButton.append(buttonGroup, small)
                cardBody.append(cardTitle, cardText, divviewButton);
                card.append(cardImg, cardBody);



                col.appendChild(card);
                row.appendChild(col);
            });
        })
        .catch(error => {
            console.error(error);

        })
        .finally(() => {
            console.log("io vengo eseguito comunque");
        });
}

const form = document.querySelector("form")
form.addEventListener("submit", ev => {
    ev.preventDefault()
    const search = document.getElementById("search")

    if (search.value !== "") {
        loadImages(search.value)
    }
})


