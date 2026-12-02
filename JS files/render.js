import { buttons } from "./user.js";
import { initialiser, sauvegarder } from "./store.js";

const data = await initialiser();
const plants = data.plants // car data il contiant un object entre un tableau

buttons()


async function afficherStatistiaue() {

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
    const listplantes = document.getElementById("listplantes");
    listplantes.innerHTML = plants
        .map(plant => `
             <div class="grid lg: border-4 border-green-500 m-2">
                <img 
                    src="${plant.image}"
                    alt="${plant.name}"
                    class="w-full h-48 object-cover">

                <div class="p-4">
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
    const dialog = document.getElementById("ajoute");
    const openBtn = document.getElementById("openBtn");
    const closeBtn = document.getElementById("closeBtn");
    const form = document.getElementById("addForm");



    // ouvrir le dialog
    openBtn.addEventListener("click", () => {
        dialog.showModal();
    });

    // fermer le dialog
    closeBtn.addEventListener("click", () => {
        dialog.close();
    });

    // quand on clique sur "Ajouter"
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

afficherStatistiaue();
afficherPlants(plants);
ajoutePlants()
