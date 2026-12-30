import test from "node:test";
import assert from "node:assert/strict";
import { createRequestService } from "../js/services/requestService.js";

function memoryStorage() {
  const data = new Map();
  return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
}

const clock = () => "2026-12-30T12:00:00.000Z";
const sample = (overrides = {}) => ({ title: "Demande de test", description: "Description de test", category: "Autre", ...overrides });

test("initialisation des trois demandes et statistiques", () => {
  const service = createRequestService(memoryStorage(), clock);
  assert.equal(service.list().length, 3);
  assert.deepEqual(service.counts(), { total: 3, pending: 1, progress: 1, resolved: 1 });
});

test("création, identifiants uniques, statut initial et détails", () => {
  const service = createRequestService(memoryStorage(), clock);
  const first = service.create(sample({ title: " Test A " }));
  const second = service.create(sample({ title: "Test B" }));
  assert.equal(first.id, 4);
  assert.equal(second.id, 5);
  assert.equal(first.title, "Test A");
  assert.equal(first.status, "En attente");
  assert.deepEqual(service.get(second.id), second);
});

test("filtres combinés et recherche sans distinction des accents", () => {
  const service = createRequestService(memoryStorage(), clock);
  assert.equal(service.list({ category: "Scolarité" }).length, 1);
  assert.equal(service.list({ category: "Scolarité", status: "Résolu" }).length, 0);
  assert.equal(service.list({ query: "releve" }).length, 1);
  assert.equal(service.list({ query: "inexistant" }).length, 0);
});

test("mise à jour des trois statuts", () => {
  const service = createRequestService(memoryStorage(), clock);
  service.updateStatus(1, "En cours");
  assert.equal(service.get(1).status, "En cours");
  service.updateStatus(1, "Résolu");
  assert.equal(service.counts().resolved, 2);
  service.updateStatus(1, "En attente");
  assert.equal(service.get(1).status, "En attente");
  assert.throws(() => service.updateStatus(1, "Invalide"));
});

test("suppression et demande introuvable", () => {
  const service = createRequestService(memoryStorage(), clock);
  service.remove(2);
  assert.equal(service.get(2), null);
  assert.equal(service.list().length, 2);
  assert.throws(() => service.remove(2));
});

test("persistance de la création, du statut et de la suppression", () => {
  const storage = memoryStorage();
  const original = createRequestService(storage, clock);
  const added = original.create(sample());
  original.updateStatus(added.id, "Résolu");
  original.remove(1);
  const reloaded = createRequestService(storage, clock);
  assert.equal(reloaded.get(added.id).status, "Résolu");
  assert.equal(reloaded.get(1), null);
  assert.equal(reloaded.list().length, 3);
});

test("formulaire : champs vides, longueur et catégories invalides", () => {
  const service = createRequestService(memoryStorage(), clock);
  for (const input of [sample({ title: " " }), sample({ description: " " }), sample({ title: "a".repeat(101) }), sample({ description: "a".repeat(1001) }), sample({ category: "Invalide" })]) {
    assert.throws(() => service.create(input));
  }
  assert.equal(service.counts().total, 3);
});

test("un stockage invalide est signalé sans remplacement", () => {
  const storage = { getItem: () => "{ invalide", setItem: () => { throw new Error("Ne pas écraser"); } };
  assert.throws(() => createRequestService(storage, clock));
});

test("une erreur de sauvegarde laisse les données précédentes intactes", () => {
  const storage = memoryStorage();
  const service = createRequestService(storage, clock);
  storage.setItem = () => { throw new Error("Stockage plein"); };
  assert.throws(() => service.create(sample()));
  assert.equal(service.counts().total, 3);
});
