const BibliothequeManager = require('../src/BibliothequeManager');

describe('BibliothequeManager', () => {
  let bibManager;

  beforeEach(() => {
    bibManager = new BibliothequeManager();
  });

  test('ajoute un livre à la liste', () => {
    const livre = bibManager.ajouterLivre('1984', 'George Orwell');

    expect(livre.titre).toBe('1984');
    expect(livre.auteur).toBe('George Orwell');
    expect(bibManager.getLivres()).toHaveLength(1);
  });

  test('retourne une liste vide par défaut', () => {
    expect(bibManager.getLivres()).toEqual([]);
  });

  test('peut ajouter plusieurs livres', () => {
    bibManager.ajouterLivre('1984', 'George Orwell');
    bibManager.ajouterLivre('Le Seigneur des Anneaux', 'J.R.R. Tolkien');
    bibManager.ajouterLivre('Fondation', 'Isaac Asimov');

    expect(bibManager.getLivres()).toHaveLength(3);
  });

  test('ajouter un livre puis reset les livres retourne une liste vide', () => {
    bibManager.ajouterLivre('1984', 'George Orwell');
    expect(bibManager.getLivres()).toHaveLength(1);

    bibManager.resetLivres();
    expect(bibManager.getLivres()).toEqual([]);
  });
});


