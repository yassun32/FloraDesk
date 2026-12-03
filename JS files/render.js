import { buttons } from "./user.js";
import { initialiser, sauvegarder } from "./store.js";

const data = await initialiser();
const plants = data.plants // car data il contiant un object entre un tableau
const listplantes = document.getElementById("listplantes");
const dialog = document.getElementById("ajoute");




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
    listplantes.innerHTML = plants
        .map(plant => `
             <div class="border-4 border-green-500 m-2">
                <img 
                    src="${plant.image}"
                    alt="${plant.name}"
                    class="w-full h-48 ">

                <div class="p-4">
                <div class="flex justify-between">
                    <button data-id="${plant.id}" class="mudif text-gray-600">✎</button>
                    ${plant.quantity <= 5 ? `
                    <p class="bg-red-400 p-2 m-2">
                        Stock critique
                    </p>
                ` : ""}
                    <button data-id="${plant.id}" class="supp text-red-500">⌫</button>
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
    const form = document.getElementById("addForm");

    openBtn.addEventListener("click", () => {
        dialog.showModal();
    });

    closeBtn.addEventListener("click", () => {
        dialog.close();
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        plants.push({
            id: `plt-${plants.length + 1}`,
            name: document.getElementById("name").value,
            category: document.getElementById("category").value,
            exposure: document.getElementById("exposure").value,
            scientificName: document.getElementById("ScientificName").value,
            quantity: Number(document.getElementById("quantity").value),
            price: Number(document.getElementById("price").value),
            image: document.getElementById("image").value || "img/default.jpg"
        });

        sauvegarder(plants)
        console.log(plants)
        initialiser()
        afficherPlants(plants);

        form.reset();   // y7yed dakchi li ktebti
        dialog.close(); // y7bs dialog
    })
}
function modifier() {
    const nameInput = document.getElementById("name");
    const categoryInput = document.getElementById("category");
    const exposureInput = document.getElementById("exposition");
    const wateringInput = document.getElementById("watering");
    const scientificInput = document.getElementById("ScientificName");
    const quantityInput = document.getElementById("quantity");
    const priceInput = document.getElementById("price");
    const imageInput = document.getElementById("image");
    const title = document.getElementById("title");
    const ajouteBtn = document.getElementById("ajouteBtn");


    listplantes.addEventListener("click", (event) => {
        const btn = event.target.closest("button");
        if (!btn) return;                       // si le click pas sur les button  

        const id = btn.dataset.id;
        const item = plants.find((p) => p.id === id);
        if (!item) return;

        if (btn.classList.contains("mudif")) {
            title.textContent = "Modifier une plante :";
            ajouteBtn.textContent = "Modifier"

            nameInput.value = item.name;
            categoryInput.value = item.category;
            exposureInput.value = item.exposition;
            wateringInput.value = item.watering;
            scientificInput.value = item.scientificName;
            quantityInput.value = item.quantity;
            priceInput.value = item.price;
            imageInput.value = item.image === "img/default.jpg" ? "" : item.image;
            console.log("imageInput:", imageInput);
            console.log("item:", item);


            dialog.showModal();
        }

        else if (btn.classList.contains("supp")) {
            if (!confirm(`Supprimer « ${item.name} » ?`)) return;
            plants = plants.filter((p) => p.id !== id);
            afficherPlantes(plants);
        }
    });
}

modifier();
buttons()
afficherStatistiaue();
afficherPlants(plants);
ajoutePlants()
modifier()
