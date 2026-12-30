export const CATEGORIES = Object.freeze([
  "Scolarité", "Informatique", "Connexion", "Matériel", "Administration", "Autre"
]);

export const STATUSES = Object.freeze(["En attente", "En cours", "Résolu"]);

export function validateRequest({ title, description, category }) {
  if (typeof title !== "string" || !title.trim() || title.trim().length > 100) {
    throw new Error("Saisissez un titre de 1 à 100 caractères.");
  }
  if (typeof description !== "string" || !description.trim() || description.trim().length > 1000) {
    throw new Error("Saisissez une description de 1 à 1 000 caractères.");
  }
  if (!CATEGORIES.includes(category)) throw new Error("Sélectionnez une catégorie valide.");
}

export function normalizeSearch(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr").trim();
}

export function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date inconnue" : new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(date);
}

export function formatId(id) {
  return `CH-${String(id).padStart(3, "0")}`;
}

export function statusClass(status) {
  if (status === "Résolu") return "badge-resolved";
  if (status === "En cours") return "badge-progress";
  return "badge-pending";
}

export function createElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

export function fillOptions(select, values) {
  values.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}
