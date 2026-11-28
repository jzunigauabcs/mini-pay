const registrarCuenta = async ({ correo, password}) => {
  const correoNormalizado = typeof correo === 'string' ? correo.trim().toLowerCase() : '';
  if(correoNormalizado.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoNormalizado) || typeof password !== "string" )
}
