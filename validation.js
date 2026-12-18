export function validerDemande(nom, mail, description) {
    return nom !== "" && mail !== "" && description !== "";
}