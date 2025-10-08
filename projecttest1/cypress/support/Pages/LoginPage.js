class LoginPage {
  visit(url) {
    cy.visit('https://stage-surescripts-2017.suiterx.com/login');
  }

  enterUsername(username) {
    cy.get('#email').type(username);
  }

  enterPassword(password) {
    cy.get('#password').type(password);
  }

  clickLogin(login) {
    cy.get('.flex > .inline-flex').click(login); //cy.get('button[type="submit"]').click();
  }

  loginAs(username, password) {
    this.visit();
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }
  assertLoginSuccess() {
    cy.url().should('include', '/dashboard');
  }
}

export default LoginPage;















