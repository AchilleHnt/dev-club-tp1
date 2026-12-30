import { createRequestService } from "./services/requestService.js";
import { createRequestCard, createRequestDetails } from "./components/requestCard.js";
import { CATEGORIES, STATUSES, fillOptions } from "./utils/helpers.js";

const byId = id => document.getElementById(id);
const form = byId("request-form");
const formError = byId("form-error");
const requestList = byId("request-list");
const categoryFilter = byId("filter-category");
const statusFilter = byId("filter-status");
const search = byId("search");
const notice = byId("notice");
const detailsDialog = byId("details-dialog");
const deleteDialog = byId("delete-dialog");
let requestToDelete = null;
let service;
let storageAvailable = true;

function showNotice(message, error = false) {
  notice.textContent = message;
  notice.classList.toggle("error", error);
  notice.hidden = false;
}

try {
  service = createRequestService(window.localStorage);
} catch (error) {
  storageAvailable = false;
  service = createRequestService(null);
  showNotice("Le stockage local est inaccessible ou invalide : les changements ne seront pas conservés après actualisation.", true);
}

fillOptions(byId("category"), CATEGORIES);
fillOptions(categoryFilter, CATEGORIES);
fillOptions(statusFilter, STATUSES);

function showDetails(id) {
  const request = service.get(id);
  if (!request) return;
  byId("details-content").replaceChildren(createRequestDetails(request));
  detailsDialog.showModal();
}

function openDelete(id) {
  const request = service.get(id);
  if (!request) return;
  requestToDelete = id;
  byId("delete-message").textContent = `La demande « ${request.title} » sera supprimée définitivement de ce navigateur.`;
  deleteDialog.showModal();
}

function applyStatus(id, status) {
  try {
    service.updateStatus(id, status);
    render();
    showNotice(storageAvailable ? "Statut mis à jour." : "Statut modifié pour cette session uniquement.", !storageAvailable);
  } catch (error) {
    showNotice(error.message, true);
    render();
  }
}

function render() {
  const items = service.list({ category: categoryFilter.value, status: statusFilter.value, query: search.value });
  const handlers = { onStatus: applyStatus, onDetails: showDetails, onDelete: openDelete };
  requestList.replaceChildren(...items.map(request => createRequestCard(request, handlers)));
  byId("empty-state").hidden = items.length !== 0;
  byId("results-count").textContent = `${items.length} demande${items.length > 1 ? "s" : ""}`;
  const counts = service.counts();
  Object.entries(counts).forEach(([key, value]) => { byId(`count-${key}`).textContent = String(value); });
}

function resetFilters() {
  search.value = "";
  categoryFilter.value = "Toutes";
  statusFilter.value = "Tous";
  render();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  formError.hidden = true;
  try {
    service.create({ title: byId("title").value, description: byId("description").value, category: byId("category").value });
    form.reset();
    resetFilters();
    showNotice(storageAvailable ? "La demande a été enregistrée." : "Demande ajoutée pour cette session uniquement.", !storageAvailable);
  } catch (error) {
    formError.textContent = error.message;
    formError.hidden = false;
  }
});

search.addEventListener("input", render);
categoryFilter.addEventListener("change", render);
statusFilter.addEventListener("change", render);
byId("reset-filters").addEventListener("click", resetFilters);
byId("close-details").addEventListener("click", () => detailsDialog.close());
byId("close-details-footer").addEventListener("click", () => detailsDialog.close());
byId("cancel-delete").addEventListener("click", () => deleteDialog.close());
deleteDialog.addEventListener("close", () => { requestToDelete = null; });
byId("confirm-delete").addEventListener("click", () => {
  if (requestToDelete === null) return;
  try {
    service.remove(requestToDelete);
    deleteDialog.close();
    render();
    showNotice(storageAvailable ? "La demande a été supprimée." : "Demande supprimée pour cette session uniquement.", !storageAvailable);
  } catch (error) {
    deleteDialog.close();
    showNotice(error.message, true);
  }
});

render();
