// controllers/cuentas.controller.js

const cuentas = require('../data/cuentas');

exports.getAllCuentas = (req, res) => {
  res.json({
    count: cuentas.length,
    data: cuentas
  });
};

exports.getCuentaById = (req, res) => {
  const id = req.params.id;
  const cuenta = cuentas.find(c => c._id === id);

  if (cuenta) {
    res.json({ finded: true, account: cuenta });
  } else {
    res.json({ finded: false });
  }
};

exports.getCuentaByQuery = (req, res) => {
  const query = req.query.queryParam;
  const isActiveFilter = req.query.isActive;

  let resultados = cuentas;

  // Paso 1: filtrar por isActive si viene en la URL
  if (isActiveFilter !== undefined) {
    const isActiveBool = isActiveFilter === 'true'; // convierte string "true"/"false" a booleano
    resultados = resultados.filter(c => c.isActive === isActiveBool);
  }

  // Paso 2: si también viene un queryParam (nombre, género o ID), seguir filtrando
  if (query) {
    resultados = resultados.filter(c =>
      c._id === query ||
      c.client.toLowerCase().includes(query.toLowerCase()) ||
      c.gender.toLowerCase() === query.toLowerCase()
    ); 
  }

  // Paso 3: construir respuesta según lo que encontró
  if (resultados.length === 0) {
    res.json({ finded: false });
  } else if (resultados.length === 1) {
    res.json({ finded: true, account: resultados[0] });
  } else {
    res.json({ finded: true, data: resultados });
  }
};


exports.getCuentasBalance = (req, res) => {
  const balances = cuentas.map(c => ({
    client: c.client,
    balance: c.balance
  }));

  res.json({ count: balances.length, data: balances });
};
