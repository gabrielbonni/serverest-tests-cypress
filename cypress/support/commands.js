Cypress.Commands.add('login', (email, password) => {
    cy.visit('/login')
    cy.get('input[placeholder="Email"]').type(email)
    cy.get('input[placeholder="Senha"]').type(password)
    cy.get('button[type="submit"]').click()
    cy.url().should('not.include', '/login')
  })
  