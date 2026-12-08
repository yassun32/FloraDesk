import { buttons, meteo } from "./user.js";
import { initialiser, sauvegarder } from "./store.js";

const data = await initialiser();
const plants = data.plants // car data il contiant un object entre un tableau
const listplantes = document.getElementById("listplantes");
const dialog = document.getElementById("ajoute");
const form = document.getElementById("addForm");
const title = document.getElementById("title");
const ajouteBtn = document.getElementById("ajouteBtn");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const expositionInput = document.getElementById("exposition");
const wateringInput = document.getElementById("watering");
const scientificInput = document.getElementById("ScientificName");
const quantityInput = document.getElementById("quantity");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");
let item = null; // Mode Ajout

function afficherStatistiaue() {

    const tableauBord = document.getElementById("tableau")

    const totales = plants.length;
    const quantite = plants.reduce((acc, el) => {
        return acc + el.quantity
    }, 0);

    let vtotale = 0;
    plants.forEach(element => {
        vtotale = element.price * element.quantity + vtotale
    });

    tableauBord.innerHTML = `
        <section class="grid grid-cols-1 md:grid-cols-3 gap-4 m-3">
            <div class="bg-white p-4 border border-gray-300 rounded">
                <p class="text-sm text-gray-500">Total Références</p>
                <p class="text-2xl font-bold">${totales}</p>
            </div>
            <div class="bg-white p-4 border border-gray-300 rounded">
                <p class="text-sm text-gray-500">Quantité en stock</p>
                <p class="text-2xl font-bold">${quantite}</p>
            </div>
            <div class="bg-white p-4 border border-gray-300 rounded">
                <p class="text-sm text-gray-500">Valeur totale</p>
                <p class="text-2xl font-bold">${vtotale} DH</p>
            </div>
        </section>
    `;

}

function afficherPlants(plants) {
    console.log(plants)
    listplantes.innerHTML = plants
        .map(plant => `
             <div class="border-4 border-green-500 m-2">
                <img 
                    src="${plant.image}"
                    alt="${plant.name}"
                    class="w-full h-48 ">

                <div class="p-4">
                <div class="flex justify-between">
                    <button data-id="${plant.id}" class="mudif text-xl">✎</button>
                    ${plant.quantity <= 5 ? `
                    <p class="bg-red-400 p-2 m-2">
                        Stock critique
                    </p>
                ` : ""}
                    <button data-id="${plant.id}" class="supp text-red-700">⌫</button>
                </div>
                    <h3 class="text-xl font-bold text-green-950 mb-1">
                    ${plant.name}
                    </h3>
                    <p class="text-xl font-bold text-green-950 mb-1">
                       ScientificName : ${plant.scientificName}
                    </p>
                    <p class="text-xl font-bold text-green-950 mb-1">
                        Catégory : ${plant.category}
                    </p>
                    <p class="text-xl font-bold text-green-950 mb-1">
                        Quantité : ${plant.quantity}
                    </p>
                    <p class="text-xl font-bold text-green-950 mb-1">
                        ${plant.price} DH
                    </p>
                    
                    
                </div>
            </div>
        `)
        .join("");

}

function ajoutePlants() {
    const openBtn = document.getElementById("openBtn");
    const closeBtn = document.getElementById("closeBtn");

    openBtn.addEventListener("click", () => {

        title.textContent = "Ajouter une plante";
        ajouteBtn.textContent = "Ajouter";

        form.reset();
        dialog.showModal();
    });

    closeBtn.addEventListener("click", () => {
        dialog.close();
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (item) {
            // Modification
            item.name = nameInput.value;
            item.category = categoryInput.value;
            item.exposition = expositionInput.value;
            item.watering = wateringInput.value;
            item.scientificName = scientificInput.value;
            item.quantity = Number(quantityInput.value);
            item.price = Number(priceInput.value);
            item.image = imageInput.value || "img/default.jpg";

        } else {
            // Ajout
            plants.push({
                id: `plt-${plants.length + 1}`,
                name: nameInput.value,
                category: categoryInput.value,
                exposition: expositionInput.value,
                watering: wateringInput.value,
                scientificName: scientificInput.value,
                quantity: Number(quantityInput.value),
                price: Number(priceInput.value),
                image: imageInput.value || "img/default.jpg"
            });
        }

        sauvegarder(plants);
        afficherStatistiaue()
        afficherPlants(plants);

        item = null;

        form.reset();
        dialog.close();
    });
}
function modifier() {
    afficherStatistiaue()

    listplantes.addEventListener("click", (event) => {

        const btn = event.target.closest("button");
        if (!btn) return;

        const id = btn.dataset.id;
        const plant = plants.find((p) => p.id === id);
        console.log(plant)

        if (!plant) return;

        if (btn.classList.contains("mudif")) {

            item = plant;

            title.textContent = "Modifier une plante :";
            ajouteBtn.textContent = "Modifier";

            nameInput.value = plant.name;
            categoryInput.value = plant.category;
            expositionInput.value = plant.exposition;
            wateringInput.value = plant.watering;
            scientificInput.value = plant.scientificName;
            quantityInput.value = plant.quantity;
            priceInput.value = plant.price;
            imageInput.value = plant.image === "img/default.jpg" ? "" : plant.image;

            dialog.showModal();
        }

        else if (btn.classList.contains("supp")) {

            if (!confirm(`Supprimer « ${plant.name} » ?`)) return;

            const index = plants.findIndex(p => p.id === id);

            plants.splice(index, 1);

            sauvegarder(plants);
            afficherStatistiaue();
            afficherPlants(plants);
        }
    });
}
//.gitignore

const searchInput = document.getElementById("search")
const categorySelect = document.getElementById("searchCategory")
const sortSelect = document.getElementById("tri")



// function applyFilters() {
//   const input = searchInput.value.trim().toLowerCase()
//   const category = categorySelect.value
//   const sort = sortSelect.value
//   console.log(input)
//   console.log(category)
//   console.log(sort)

//   // 1. filtre (recherche + catégorie)
//   let result = plants.filter(plant => {
//     const matchSearch =
//       plant.name.toLowerCase().includes(input) ||
//       plant.scientificName.toLowerCase().includes(input )

//     const matchCategory =
//       category === "-- Choisir --" || plant.category === category

//     return matchSearch && matchCategory
//   })

//   // 2. tri
//   switch (sort) {
//     case "prix croissant":
//       result.sort((a, b) => a.price - b.price)
//       break
//     case "prix décroissant":
//       result.sort((a, b) => b.price - a.price)
//       break
//     case "A-Z":
//       result.sort((a, b) => a.name.localeCompare(b.name))
//       break
//     case "Z-A":
//       result.sort((a, b) => b.name.localeCompare(a.name))
//       break
//     case "quantité croissant":
//       result.sort((a, b) => a.quantity - b.quantity)
//       break
//     case "quantité décroissant":
//       result.sort((a, b) => b.quantity - a.quantity)
//       break
//   }

//   afficherPlants(result)
// }
function FilterSearchTri(data, searchword, selectedcategory, sort) {
    let result = data.filter(plant => {
        return selectedcategory === "" || plant.category === selectedcategory;
    });


    result = result.filter(plant => {
        return plant.name.toLowerCase().includes(searchword.toLowerCase()) || plant.scientificName.toLowerCase().includes(searchword.toLowerCase());
    });
    switch (sort) {
        case "prix croissant":
            result.sort((a, b) => a.price - b.price)
            break
        case "prix décroissant":
            result.sort((a, b) => b.price - a.price)
            break
        case "A-Z":
            result.sort((a, b) => a.name.localeCompare(b.name))
            break
        case "Z-A":
            result.sort((a, b) => b.name.localeCompare(a.name))
            break
        case "quantité croissant":
            result.sort((a, b) => a.quantity - b.quantity)
            break
        case "quantité décroissant":
            result.sort((a, b) => b.quantity - a.quantity)
            break
    }
    afficherPlants(result)

}

searchInput.addEventListener("input", e => {

    console.log(searchInput.value)
    FilterSearchTri(plants, searchInput.value, categorySelect.value, sortSelect.value)
}
)
categorySelect.addEventListener("change",e => {

    console.log(categorySelect.value)
    FilterSearchTri(plants, searchInput.value, categorySelect.value, sortSelect.value)
})

sortSelect.addEventListener("change", e => {

    console.log(categorySelect.value)
    FilterSearchTri(plants, searchInput.value, categorySelect.value, sortSelect.value)
})

afficherStatistiaue();
afficherPlants(plants);
ajoutePlants()
modifier();
buttons()
meteo()

