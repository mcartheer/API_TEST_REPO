class PharmaciesScreen {
  visit(url) {
    cy.visit('https://stage-surescripts-2017.suiterx.com/pharmacies');
  }
  assertLoginSuccess() {
    cy.url().should('include', '/Pharmacies');
  }
}

export default PharmaciesScreen;