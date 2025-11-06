const db = {
  usuarios: [],
  instrumentos: [],
  nextUsuarioId: 1,
  nextInstrumentoId: 1,
};

function seedData() {
  if (db.usuarios.length > 0) return;

  db.usuarios.push(
    {
      id: db.nextUsuarioId++,
      name: 'Encarregado Regional',
      email: 'encarregado@example.com',
      password: 'password',
      role: 'encarregado_regional'
    },
    {
      id: db.nextUsuarioId++,
      name: 'Secretario da Musica',
      email: 'secretario@example.com',
      password: 'password',
      role: 'secretario_musica'
    }
  );

  db.instrumentos.push(
    {
      id: db.nextInstrumentoId++,
      name: 'Violão',
      color: 'Natural',
      quantity: 5
    },
    {
      id: db.nextInstrumentoId++,
      name: 'Teclado',
      color: 'Preto',
      quantity: 2
    }
  );
}

module.exports = { db, seedData };
