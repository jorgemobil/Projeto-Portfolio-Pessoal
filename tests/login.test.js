const request = require('supertest');
const { expect } = require('chai');
require('dotenv').config();
const postLogin = require('../fixtures/postLogin.json');


describe('Login', () => {
  describe('POST /login',  () => {
     it('Deve retornar 200 com token em string quando usar credenciais válidas', async () => {
        const resposta = await request('http://localhost:3000')
          .post('/auth/login')
          .set('Content-Type', 'application/json')
          .send({
            'email':    'encarregado@example.com',
            'password': 'password'
          })

          expect(resposta.status).to.equal(200);
          expect(resposta.body.token).to.be.a('string');
    
    });  

    
});
});
     