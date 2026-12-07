/* MODELO: conexión con Supabase y textos de la página para eliminar la cuenta.
   La clave publicable es pública por diseño: los datos están protegidos por las
   políticas RLS y la función eliminar-cuenta solo borra al dueño de la sesión. */
EP.modelos.cuenta = {
  supabase: {
    url: 'https://alejzmwybxqpneplttmp.supabase.co',
    clave: 'sb_publishable_QFJ0PJT1D4Hv47KJlZz4-Q_i-KKllTh',
    funcion: 'eliminar-cuenta',
  },
  seBorra: [
    'Tu cuenta y tu perfil.',
    'Tus reportes de mascotas perdidas, encontradas y vistas, con sus fotos.',
    'Tus coincidencias, conversaciones y mensajes.',
    'Tus denuncias y los celulares vinculados a las notificaciones.',
  ],
  // Traduce los errores más comunes de Supabase a un lenguaje simple.
  traducirError(mensaje = '') {
    const m = mensaje.toLowerCase();
    if (m.includes('invalid login credentials')) return 'El correo o la contraseña no son correctos.';
    if (m.includes('email not confirmed')) return 'Primero confirma tu correo con el enlace que te enviamos al registrarte.';
    if (m.includes('failed to fetch') || m.includes('network')) return 'No hay conexión. Revisa tu internet e inténtalo de nuevo.';
    if (m.includes('rate limit') || m.includes('too many')) return 'Hiciste demasiados intentos. Espera unos minutos.';
    return 'No pudimos completar la acción. Inténtalo de nuevo en unos minutos.';
  },
};
