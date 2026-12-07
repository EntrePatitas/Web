/* CONTROLADOR: inicia sesión con Supabase, pide confirmación y llama a la
   función eliminar-cuenta, que borra las fotos y la cuenta (los demás datos
   se eliminan en cascada en la base de datos). */
EP.controladores.cuenta = {
  async iniciar() {
    const m = EP.modelos.cuenta;
    const v = EP.vistas.cuenta;
    const panel = document.getElementById('panel');
    const cliente = window.supabase.createClient(m.supabase.url, m.supabase.clave, {
      auth: { persistSession: true, detectSessionInUrl: true },
    });

    const pintar = (html) => { panel.innerHTML = html; };

    const mostrarSegunSesion = async () => {
      const { data } = await cliente.auth.getSession();
      const usuario = data.session?.user;
      if (usuario) pintar(v.confirmar(usuario.email ?? 'tu cuenta', m.seBorra));
      else pintar(v.ingreso());
    };

    panel.addEventListener('change', (e) => {
      if (e.target.id === 'entiendo') panel.querySelector('#form-eliminar button').disabled = !e.target.checked;
    });

    panel.addEventListener('click', async (e) => {
      const accion = e.target.closest('[data-accion]')?.dataset.accion;
      if (accion === 'google') {
        // Vuelve a esta misma página con la sesión iniciada.
        const volver = location.href.split('#')[0].split('?')[0];
        await cliente.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: volver } });
      } else if (accion === 'salir') {
        await cliente.auth.signOut();
        pintar(v.ingreso());
      }
    });

    panel.addEventListener('submit', async (e) => {
      e.preventDefault();
      const boton = e.target.querySelector('button[type="submit"]');

      if (e.target.id === 'form-ingreso') {
        const correo = e.target.correo.value.trim();
        const clave = e.target.clave.value;
        if (!correo || !clave) return v.mostrarError(panel, 'Escribe tu correo y tu contraseña.');
        v.ocupado(boton, 'Entrando…');
        const { error } = await cliente.auth.signInWithPassword({ email: correo, password: clave });
        if (error) { v.libre(boton); return v.mostrarError(panel, m.traducirError(error.message)); }
        return mostrarSegunSesion();
      }

      if (e.target.id === 'form-eliminar') {
        v.ocupado(boton, 'Eliminando…');
        const { data, error } = await cliente.functions.invoke(m.supabase.funcion, { method: 'POST', body: {} });
        if (error || !data?.ok) { v.libre(boton); return v.mostrarError(panel, m.traducirError(error?.message)); }
        // La cuenta ya no existe: se limpia la sesión guardada en el navegador.
        await cliente.auth.signOut({ scope: 'local' });
        pintar(v.listo());
      }
    });

    await mostrarSegunSesion();
  },
};

document.addEventListener('DOMContentLoaded', () => EP.controladores.cuenta.iniciar());
