class OutboxScreen {
  visit(url) {
    cy.visit('https://stage-surescripts-2017.suiterx.com/outboxes');
  }
  assertLoginSuccess() {
    cy.url().should('include', '/Outboxes');
  }
}

export default OutboxScreen;