/// <reference types="cypress" />

describe('API Serverest - testes Cypress', () => {
    const baseUrl = 'https://serverest.dev';
    let idUsuario;
  
    it('1 - Lista usuários e valida retorno da API', () => {
      cy.request('GET', `${baseUrl}/usuarios`).then(response => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('quantidade');
        expect(response.body).to.have.property('usuarios');
        expect(response.body.usuarios).to.be.an('array');
  
        if (response.body.usuarios.length > 0) {
          expect(response.body.usuarios[0]).to.have.all.keys(
            '_id',
            'nome',
            'email',
            'password',
            'administrador'
          );
        }
      });
    });
  
    it('2 - Cadastro de novo usuário e validação de resposta', () => {
      const novoUsuario = {
        nome: 'Gabriel Bonni',
        email: 'gabriel.bonni.test@gmail.com',
        password: 'senha123',
        administrador: 'true' // precisa ser string conforme API
      };
  
      cy.request({
        method: 'POST',
        url: `${baseUrl}/usuarios`,
        body: novoUsuario,
        failOnStatusCode: false,
      }).then(response => {
        cy.log('Resposta do cadastro:', JSON.stringify(response.body));
  
        if (response.status === 201) {
          // Cadastro realizado com sucesso
          expect(response.body).to.have.property('message', 'Cadastro realizado com sucesso');
          expect(response.body).to.have.property('_id');
          idUsuario = response.body._id;
        } else if (response.status === 400) {
          // Possível erro de email duplicado
          if (!response.body.hasOwnProperty('message')) {
            throw new Error(
              `Esperava propriedade 'message' no corpo, mas recebeu: ${JSON.stringify(response.body)}`
            );
          }
          expect(response.body.message).to.include('email já está sendo usado');
        } else {
          // Outros erros não esperados
          throw new Error(`Status inesperado: ${response.status} - Body: ${JSON.stringify(response.body)}`);
        }
      });
    });
  
    it('3 - Login com usuário cadastrado e validação do token', () => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          email: 'gabriel.bonni.test@gmail.com',
          password: 'senha123',
        },
        failOnStatusCode: false,
      }).then(response => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('authorization');
      });
    });
  });
  