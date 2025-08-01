/// <reference types="cypress" />

describe('Testes Frontend ServeRest', () => {
    beforeEach(() => {
      cy.visit('https://front.serverest.dev/login');
    });
  
    it('1 - Valida elementos da página inicial e tenta login inválido, verifica mensagem e URL', () => {
      // Valida campos visíveis na tela de login
      cy.get('input[data-testid="email"]').should('be.visible');
      cy.get('input[data-testid="senha"]').should('be.visible');
      cy.get('button[data-testid="entrar"]').should('be.visible');
      cy.get('a[data-testid="cadastrar"]').should('be.visible');
  
      // Preenche login com dados incorretos e tenta entrar
      cy.get('input[data-testid="email"]').clear().type('usuario.invalido@test.com');
      cy.get('input[data-testid="senha"]').clear().type('senhaerrada');
      cy.get('button[data-testid="entrar"]').click();
  
      // Verifica mensagem de erro e URL exata da página de login
      cy.contains('Email e/ou senha inválidos').should('be.visible');
      cy.url().should('eq', 'https://front.serverest.dev/login');
    });
  
    it('2 - Navega para cadastro, valida campos, realiza cadastro e valida mensagens e redirecionamento', () => {
      cy.get('a[data-testid="cadastrar"]').click();
      cy.url().should('include', '/cadastrarusuarios');
      cy.get('h2.font-robot').should('contain.text', 'Cadastro');
  
      // Preenche o formulário de cadastro
      cy.get('input[data-testid="nome"]').type('Gabriel Bonni');
      cy.get('input[data-testid="email"]').clear().type('gabriel.bonni.test@gmail.com');
      cy.get('input[data-testid="password"]').type('senha123');
      cy.get('input[data-testid="checkbox"]').check();
      cy.get('button[data-testid="cadastrar"]').click();
  
      // Aguarda alerta com timeout de até 7s para capturar mensagem
      cy.get('div.alert', { timeout: 7000 }).should('be.visible').then($alert => {
        const texto = $alert.text().toLowerCase();
        cy.log('Mensagem capturada:', texto);
  
        const sucesso = texto.includes('cadastro realizado com sucesso');
        const duplicado = texto.includes('este email já está sendo usado');
  
        if (sucesso) {
          cy.log('Mensagem de sucesso detectada');
          // Valida o redirecionamento exato após sucesso
          cy.url({ timeout: 7000 }).should('eq', 'https://front.serverest.dev/admin/home');
        } else if (duplicado) {
          cy.log('Mensagem de email duplicado detectada');
          // Continua na página de cadastro se duplicado
          cy.url().should('include', '/cadastrarusuarios');
        } else {
          cy.log('Mensagem inesperada:', texto);
          throw new Error('Mensagem inesperada: nem sucesso nem email duplicado');
        }
      });
    });
  
    it('3 - Login com usuário cadastrado e valida URL exata da página redirecionada', () => {
      cy.get('input[data-testid="email"]').clear().type('gabriel.bonni.test@gmail.com');
      cy.get('input[data-testid="senha"]').clear().type('senha123');
      cy.get('button[data-testid="entrar"]').click();
  
      cy.url().should('eq', 'https://front.serverest.dev/admin/home');
    });
  });
  