class PrescribersScreen {
  visit(url) {
    cy.visit('https://stage-surescripts-2017.suiterx.com/prescribers');
  }
  assertLoginSuccess() {
    cy.url().should('include', '/Prescribers');
  }
}

export default PrescribersScreen;