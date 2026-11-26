
describe('Demo Web Shop - Medium Level E2E Automation Suite', () => {

  const uniqueEmail = `teststudent_${Date.now()}@example.com`;
  const password = 'TestPassword123!';

  beforeEach(() => {
    cy.visit('/');
  });

  it('1. Should register a new user account successfully', () => {
    cy.get('.ico-register').click();
    cy.url().should('include', '/register');

    cy.get('#gender-female').click();
    cy.get('#FirstName').type('Jasmine');
    cy.get('#LastName').type('Student');
    cy.get('#Email').type(uniqueEmail);
    cy.get('#Password').type(password);
    cy.get('#ConfirmPassword').type(password);

    cy.get('#register-button').click();

    cy.get('.result').should('contain.text', 'Your registration completed');
    cy.get('.ico-logout').should('be.visible');
  });

  it('2. Should log in with created credentials', () => {
    cy.get('.ico-login').click();
    cy.url().should('include', '/login');

    cy.get('#Email').type(uniqueEmail);
    cy.get('#Password').type(password);
    cy.get('input.button-1.login-button').click();

    cy.get('.header-links .account').should('contain.text', uniqueEmail);
  });

  it('3. Should search for products and view details', () => {
    cy.get('#small-searchterms').type('Computer{enter}');

    cy.get('.product-title').should('have.length.gt', 0);
    cy.get('.product-title a').first().click();

    cy.get('.product-name').should('be.visible');
  });

  it('4. Should add an item to the shopping cart', () => {
    cy.get('.top-menu a[href="/books"]').first().click();

    cy.url().should('include', '/books');

    cy.get('.product-item').should('have.length.gt', 0);

    cy.get('.product-item').first().within(() => {
      cy.get('input[value="Add to cart"]')
        .should('be.visible')
        .click();
    });

    cy.wait(2000);

    cy.get('#bar-notification').then(($notification) => {
      cy.log('Notification text: ' + $notification.text());
      cy.log('Notification display: ' + $notification.css('display'));
    });
  });

});
