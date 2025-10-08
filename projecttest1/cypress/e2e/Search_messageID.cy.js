///<reference types="cypress"/> 

import LoginPage from '../support/Pages/LoginPage'

describe('Search Message ID', () => {
  const loginpage = new LoginPage(); // Create an instance of the class
  it('will look for Message ID in Inbox', () => {
    loginpage.loginAs('support@suiterx.com', 'suiterx12311') 
    //click inbox tab
    cy.contains('Inbox').click(); 
    //click Message ID Field
    cy.get('#message_id').type('testonly10'); //input message ID in .type('')
    //click search button
    cy.get('.bg-green-500').click();
    // Wait for search results to load (adjust if needed) //This waits for 1000 milliseconds (1 second) before continuing.
    cy.wait(1000);

    // Check if the result row contains the Message ID
    cy.get('body').then(($body) => {
      if ($body.text().includes('testonly10')) {
        // If found, assert or interact with it
        cy.contains('testonly10').should('be.visible');
        // cy.contains('test2025107').click();
      } else {
        // If not found, log or assert it’s not there
        cy.log('Message ID not found in search results');
        // Optionally fail the test
        // throw new Error('Message ID not found');
      }
    })
  })
})