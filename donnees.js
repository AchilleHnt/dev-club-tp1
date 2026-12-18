export let demandes = [
      { id: 1, nom: "Koffi Dossou", mail: "koffi@example.com", categorie: "Connexion", priorite: "Urgente", description: "Je n'arrive pas à accéder au Wi-Fi du campus.", statut: "En attente" },
      { id: 2, nom: "Sara A.", mail: "sara@example.com", categorie: "Scolarité", priorite: "Normale", description: "Je souhaite obtenir des informations sur mon relevé.", statut: "En attente" },
      { id: 3, nom: "Junior M.", mail: "junior@example.com", categorie: "Matériel", priorite: "Normale", description: "Un ordinateur de la salle ne démarre plus.", statut: "En attente" }
    ];


export function marquerCommeTraitee(id) {
    let trouve = demandes.find(d => d.id === id);

    if (trouve) {
        trouve.statut = "Traitée";
    }
}