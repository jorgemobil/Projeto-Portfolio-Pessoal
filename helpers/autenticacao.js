const request = require('supertest');
const postLogin = require('../fixtures/postLogin.json')

const obterToken = async (email, password) => {
      const bodyLogin = { ...postLogin }
      bodyLogin.email = email
      bodyLogin.password = password 

      const respostaLogin = await request(process.env.BASE_URL)
                .post('/auth/login')
                .set('Content-Type', 'application/json')
                .send(bodyLogin)

              return respostaLogin.body.token
}

module.exports = {
    obterToken
}