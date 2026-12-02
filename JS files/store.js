async function getPlants() {
    try {
        const response = await fetch("./data/plants.json");

        if (!response.ok) {
            throw new Error("Erreur lors du chargement des trajets");
        }

        const plants = await response.json();

        return plants;

    } catch (error) {
        console.log(error);
        throw error;
    }
}

export async function initialiser() {
    //en doit toujour metter le cas d'un error

    try {
        const donnees = localStorage.getItem("platns");

        //si les donnee nest donne localstorage en aprende les donne dans le fichie json

        if (donnees) {
            console.log(JSON.parse(donnees) + "hna jbd data mn localstorage ")
            return JSON.parse(donnees);
        }

        const plantsData = await getPlants();

        localStorage.setItem("plants", JSON.stringify(plantsData));
        console.log("le data est from le fiche json")
        return plantsData;

    } catch (error) {
        console.log("Erreur d'initialisation :", error.message);
        throw error;
    }
}

export function sauvegarder(plants) {
    try {
        localStorage.setItem("plants", JSON.stringify(plants));
        console.log("souvgarded avec secssec")
    } catch (error) {
        console.log("Erreur de sauvegarde :", error);
    }
}