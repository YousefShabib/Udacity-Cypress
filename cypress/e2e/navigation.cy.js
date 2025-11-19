describe('Navigation Tests', () => {
  beforeEach(() => {
      cy.visit('http://localhost:1234');
  });

  it('Navigates to Home', () => {
      cy.get('#homePage').click({ force: true });
      cy.contains("A Digital Study Solution for the Modern World").should("be.visible");
  });

  it('Navigates to About', () => {
      cy.get('#aboutPage').click({ force: true });
      cy.contains("About Study Night").should("be.visible");
  });

  it('Navigates to Card Sets', () => {
      cy.get('#cardSetPage').click({ force: true });
      cy.contains("Study Set Library").should("be.visible");
  });
});
