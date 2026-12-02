// logique (aucun DOM)
// │   │   ├── placesLibres(trip)         capacity - reservations.length
// │   │   ├── estVIP(siege)              sièges 01 à 04
// │   │   ├── prixSiege(prix, siege)     +10 % si VIP
// │   │   ├── recetteTrajet(trip)        reduce
// │   │   ├── reserver(trip, p, siege)
// │   │   ├── modifier(trip, siege, p)
// │   │   ├── annuler(trip, siege)       + 1er en attente obtient le siège
// │   │   ├── inscrireEnAttente(trip, p)
// │   │   └── retirerDeAttente(trip, i)
//border-2 : épaisseur du cadre.
import { initialiser, sauvegarder } from "./store.js";

const plants = await initialiser()
console.log(plants)
