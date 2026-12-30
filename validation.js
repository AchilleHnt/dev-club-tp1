export function validerDemande(nom, mail, description) {
  const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nom || !mail || !description) {
    return "Tous les champs sont obligatoires.";
  }

  if (!formatEmail.test(mail)) {
    return "Veuillez saisir une adresse e-mail valide.";
  }

  return null;
}