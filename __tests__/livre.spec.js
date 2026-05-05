const BibliothequeManager = require('../src/BibliothequeManager');

describe('BibliothequeManager', () => {
  let bibManager;

  beforeEach(() => {
    bibManager = new BibliothequeManager();
  });

  describe('ajouterLivre', () => {
    test('ajoute un livre à la liste', () => {
      const livre = bibManager.ajouterLivre('1984', 'George Orwell');

      expect(livre).toHaveProperty('titre', '1984');
      expect(livre).toHaveProperty('auteur', 'George Orwell');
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
      expect(bibManager.getLivres()[0]).toHaveProperty('titre', '1984');
      expect(bibManager.getLivres()[1]).toHaveProperty('titre', 'Le Seigneur des Anneaux');
      expect(bibManager.getLivres()[2]).toHaveProperty('titre', 'Fondation');
    });

    test('ajouter un livre puis reset les livres retourne une liste vide', () => {
      bibManager.ajouterLivre('1984', 'George Orwell');
      expect(bibManager.getLivres()).toHaveLength(1);

      bibManager.resetLivres();
      expect(bibManager.getLivres()).toEqual([]);
    });
  });

  describe('paramètres d\'entrée', () => {
    // Utiliser test.each pour tester avec plusieurs paramètres
    test.each([
      ['Don Quichotte', 'Miguel de Cervantes'],
      ['Orgueill et préjugés', 'Jane Austen'],
      ['Les Misérables', 'Victor Hugo'],
      ['Le Comte de Monte-Cristo', 'Alexandre Dumas'],
    ])('ajoute correctement un livre avec titre "%s" et auteur "%s"', (titre, auteur) => {
      const livre = bibManager.ajouterLivre(titre, auteur);

      expect(livre.titre).toBe(titre);
      expect(livre.auteur).toBe(auteur);
      expect(bibManager.getLivres()).toContainEqual(livre);
    });
  });

  describe('gestion des erreurs', () => {
    test('lève une erreur si le titre est manquant', () => {
      expect(() => {
        bibManager.ajouterLivre('', 'George Orwell');
      }).toThrow('Le titre et l\'auteur sont obligatoires');
    });

    test('lève une erreur si l\'auteur est manquant', () => {
      expect(() => {
        bibManager.ajouterLivre('1984', '');
      }).toThrow('Le titre et l\'auteur sont obligatoires');
    });
  });
});

