const crearUsuarios = async (req, res) => {
  const usuario = await cuentaServicios.registrarCuenta(req.body ?? {});
  res.status(201).json(usuario);
};

module.exports = {
  crearUsuarios,
};
