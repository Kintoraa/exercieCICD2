/**
 * Classe de gestion d'une liste de livres
 */
class BibliothequeManager {
  constructor() {
    this.livres = [];
  }

  /**
   * Initialiser la liste des livres (vide)
   */
  resetLivres() {
    this.livres = [];
  }

  /**
   * Récupérer la liste des livres
   * @returns {Array} - Liste des livres
   */
  getLivres() {
    return this.livres;
  }

  /**
   * Ajouter un livre à la liste
   * @param {string} titre - Le titre du livre
   * @param {string} auteur - L'auteur du livre
   * @returns {Object} - Le livre ajouté
   */
  ajouterLivre(titre, auteur) {
    if (!titre || !auteur) {
      throw new Error('Le titre et l\'auteur sont obligatoires');
    }

    const livre = {
      id: this.livres.length + 1,
      titre,
      auteur,
    };

    this.livres.push(livre);
    return livre;
  }
}

module.exports = BibliothequeManager;

