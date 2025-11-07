const request = require('supertest');
const { expect } = require('chai');
const { obterToken } = require('../helpers/autenticacao');
require('dotenv').config();


describe('Instrumentos', () => {
 
  describe('POST /instruments',  () => {

    let token

    beforeEach(async () => {
      token = await obterToken('encarregado@example.com', 'password')
        
    })

    it('Deve retornar sucesso com 201 com o instrumento criado quando usar dados válidos', async () => {

      const resposta = await request('http://localhost:3000')
        .post('/instruments')
        .set('Content-Type', 'application/json')
        .set('Authorization', 'Bearer ' + token)
        .send({
          name: 'Violino',
          color: 'Marrom',
          quantity: 5,
        });

      expect(resposta.status).to.equal(201);


    })
  })
})