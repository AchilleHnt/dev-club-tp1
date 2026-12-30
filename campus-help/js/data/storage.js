const STORAGE_KEY = "esgis-campushelp-mvp-v1";

// localStorage is deliberately isolated from the business logic.
export function loadRequests(storage) {
  if (!storage) return null;
  const raw = storage.getItem(STORAGE_KEY);
  if (raw === null) return null;
  const requests = JSON.parse(raw);
  if (!Array.isArray(requests)) throw new Error("Format des données locales invalide.");
  return requests;
}

export function saveRequests(storage, requests) {
  if (storage) storage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

export function createDemoRequests(date = new Date().toISOString()) {
  return [
    { id: 1, title: "Accès au relevé de notes", description: "Je souhaite savoir comment consulter mon relevé de notes du semestre.", category: "Scolarité", status: "En attente", createdAt: date, updatedAt: date },
    { id: 2, title: "Connexion au Wi-Fi du campus", description: "La connexion au réseau étudiant échoue dans la salle de cours.", category: "Connexion", status: "En cours", createdAt: date, updatedAt: date },
    { id: 3, title: "Ordinateur de la salle informatique", description: "Un ordinateur de la salle ne démarrait plus. Le problème a été résolu.", category: "Matériel", status: "Résolu", createdAt: date, updatedAt: date }
  ];
}
