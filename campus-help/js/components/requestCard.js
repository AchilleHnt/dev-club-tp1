import { createElement, fillOptions, formatDate, formatId, statusClass, STATUSES } from "../utils/helpers.js";

export function createRequestCard(request, handlers) {
  const card = createElement("article", "request-card");
  card.dataset.id = String(request.id);

  const top = createElement("div", "request-top");
  const heading = createElement("div");
  const label = createElement("div", "request-label");
  label.append(createElement("span", "request-id", formatId(request.id)), createElement("span", "", "·"), createElement("span", "", request.category));
  heading.append(label, createElement("h3", "request-title", request.title));
  top.append(heading, createElement("span", `badge ${statusClass(request.status)}`, request.status));

  const preview = request.description.length > 160 ? `${request.description.slice(0, 160)}…` : request.description;
  const description = createElement("p", "request-description", preview);
  const footer = createElement("div", "request-footer");
  footer.append(createElement("span", "muted", `Créée le ${formatDate(request.createdAt)}`));

  const actions = createElement("div", "request-actions");
  const status = createElement("select", "status-select");
  status.setAttribute("aria-label", `Modifier le statut de ${request.title}`);
  fillOptions(status, STATUSES);
  status.value = request.status;
  status.addEventListener("change", () => handlers.onStatus(request.id, status.value));

  const details = createElement("button", "button button-secondary", "Détails");
  details.type = "button";
  details.addEventListener("click", () => handlers.onDetails(request.id));

  const remove = createElement("button", "button button-secondary delete-button", "Supprimer");
  remove.type = "button";
  remove.addEventListener("click", () => handlers.onDelete(request.id));

  actions.append(status, details, remove);
  footer.append(actions);
  card.append(top, description, footer);
  return card;
}

export function createRequestDetails(request) {
  const list = createElement("dl", "detail-list");
  const entries = [
    ["Identifiant", formatId(request.id)], ["Titre", request.title],
    ["Catégorie", request.category], ["Statut", request.status],
    ["Description", request.description], ["Création", formatDate(request.createdAt)],
    ["Dernière modification", formatDate(request.updatedAt)]
  ];
  entries.forEach(([label, value]) => {
    const entry = createElement("div");
    entry.append(createElement("dt", "", label), createElement("dd", "", value));
    list.append(entry);
  });
  return list;
}
