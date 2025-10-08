class InboxScreen {
  visit(url) {
    cy.visit('https://stage-surescripts-2017.suiterx.com/inboxes');
  }
  assertLoginSuccess() {
    cy.url().should('include', '/inboxes');
  }
}

export default InboxScreen;