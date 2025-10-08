import LoginPage from '../support/Pages/LoginPage'

describe('Inbox screen then create XML file', () => {
  const loginPage = new LoginPage();  // Create an instance of the class

  it('From Inbox screen to create XML file', () => {
    loginPage.loginAs('support@suiterx.com', 'suiterx12311');
    //click Inbox Section
    cy.contains('Inbox').click(); 
    //click Create button
    cy.get('.bg-blue-500').click();  

    //load .txt file from pc and load in xml field
    cy.readFile('cypress/fixtures/escript_cypress.txt').then((text) => {
    cy.get('#xml_msg').invoke('val', text).trigger('input');//cy.get('#xml_msg').type(text); // OR use .invoke('val', text).trigger('input'); if it's long
    })
    
    //click Save button
    cy.get('.py-3 > .inline-flex').click();
    
    //Assert that the user successfully submitted xml file
    cy.contains('Message successfully created!!!').should('be.visible'); 
  })
})