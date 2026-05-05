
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


  // test

  ajouterLivre(titre, auteur) {
    const livre = {
      titre,
      auteur,
    };

    this.livres.push(livre);
    return livre;
  }
}

module.exports = BibliothequeManager;

