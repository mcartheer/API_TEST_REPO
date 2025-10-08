/// <reference types="cypress" />

import LoginPage from '../support/Pages/LoginPage';

describe('Login Test using Surescripts Page Object', () => {
  const loginPage = new LoginPage();  // Create an instance of the class
  
  it('should login successfully and show dashboard', () => {
    loginPage.loginAs('support@suiterx.com', 'suiterx12311');
    loginPage.assertLoginSuccess();
  })

  it('allow navigation to Inbox after login', () => {
    loginPage.loginAs('support@suiterx.com', 'suiterx12311');
    //Cypress looks for something labeled Inbox and clicks it.
    cy.contains('Inbox').click(); 
  })

  it('allow navigation to Outbox after login', () => {
    loginPage.loginAs('support@suiterx.com', 'suiterx12311');
    //Cypress looks for something labeled Outbox and clicks it.
    cy.contains('Outbox').click(); 
  })

  it('allow navigation to Prescribers after login', () => {
    loginPage.loginAs('support@suiterx.com', 'suiterx12311');
    //Cypress looks for something labeled Prescribers and clicks it.
    cy.contains('Prescribers').click(); 
  })
  
  it('allow navigation to Pharmacies after login', () => {
    loginPage.loginAs('support@suiterx.com', 'suiterx12311');
    //Cypress looks for something labeled Pharmacies and clicks it.
    cy.contains('Pharmacies').click(); 
  })

  //Click SuiteRx Support dropdown until Logout
  it('Click SuiteRx Support dropdown and logout', () => {
    loginPage.loginAs('support@suiterx.com', 'suiterx12311');
    cy.get('.relative > :nth-child(1) > .flex > :nth-child(1)').click(); // OR cy.contains('SuiteRx Support').click();

    //Logout from Surescript 
    cy.get('.rounded-md > form > .block').click(); //OR cy.contains('Log out').click();
    
    //Assert that the user is redirected to the home (logout) page
    cy.url().should('eq', 'https://stage-surescripts-2017.suiterx.com/'); // Adjust this to your actual login URL
    cy.contains('Log in').should('be.visible'); // Optional: confirm login page content
  //}) 
  })
  
})
 
    //go to SRxGateway website
    //cy.visit('https://stage-surescripts-2017.suiterx.com/login')

    //input username
    //cy.get('#email').type('support@suiterx.com')

    //input password
    //cy.get('#password').type('suiterx12311')

    //click login button
    //cy.get('.flex > .inline-flex').click()

    // Wait and check that dashboard is visible
    //cy.get('.hidden > .border-indigo-400')

    // Optional: check for a dashboard-specific element
    //cy.get('.p-6').should('be.visible');