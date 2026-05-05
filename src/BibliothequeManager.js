
class BibliothequeManager {
  constructor() {
    this.livres = [];
  }

  resetLivres() {
    this.livres = [];
  }

  getLivres() {
    return this.livres;
  }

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

