import { loadRequests, saveRequests, createDemoRequests } from "../data/storage.js";
import { CATEGORIES, STATUSES, normalizeSearch, validateRequest } from "../utils/helpers.js";

export function createRequestService(storage, now = () => new Date().toISOString()) {
  const stored = loadRequests(storage);
  let requests = stored ?? createDemoRequests(now());

  // Refuse corrupted storage rather than silently overwriting it.
  if (requests.some(request => !request || !Number.isSafeInteger(request.id) || request.id < 1 ||
      typeof request.title !== "string" || typeof request.description !== "string" ||
      !CATEGORIES.includes(request.category) || !STATUSES.includes(request.status) ||
      typeof request.createdAt !== "string" || typeof request.updatedAt !== "string") ||
      new Set(requests.map(request => request.id)).size !== requests.length) {
    throw new Error("Les données locales sont invalides.");
  }
  if (stored === null) saveRequests(storage, requests);

  function commit(next) {
    saveRequests(storage, next);
    requests = next;
  }

  function get(id) {
    const request = requests.find(item => item.id === id);
    return request ? { ...request } : null;
  }

  function list({ category = "Toutes", status = "Tous", query = "" } = {}) {
    const search = normalizeSearch(query);
    return requests.filter(request => {
      const categoryMatches = category === "Toutes" || request.category === category;
      const statusMatches = status === "Tous" || request.status === status;
      const queryMatches = !search || normalizeSearch(`${request.title} ${request.description}`).includes(search);
      return categoryMatches && statusMatches && queryMatches;
    }).map(request => ({ ...request })).reverse();
  }

  function create(input) {
    validateRequest(input);
    const id = requests.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const date = now();
    const request = {
      id, title: input.title.trim(), description: input.description.trim(),
      category: input.category, status: "En attente", createdAt: date, updatedAt: date
    };
    commit([...requests, request]);
    return { ...request };
  }

  function updateStatus(id, status) {
    if (!STATUSES.includes(status)) throw new Error("Statut non valide.");
    if (!get(id)) throw new Error("Demande introuvable.");
    commit(requests.map(request => request.id === id ? { ...request, status, updatedAt: now() } : request));
    return get(id);
  }

  function remove(id) {
    if (!get(id)) throw new Error("Demande introuvable.");
    commit(requests.filter(request => request.id !== id));
  }

  function counts() {
    return {
      total: requests.length,
      pending: requests.filter(request => request.status === "En attente").length,
      progress: requests.filter(request => request.status === "En cours").length,
      resolved: requests.filter(request => request.status === "Résolu").length
    };
  }

  return { list, get, create, updateStatus, remove, counts };
}
