/* VISTA: los tres estados de la página (ingresar, confirmar y listo). */
EP.vistas.cuenta = {
  ingreso: () => `
    <h2>Primero, inicia sesión</h2>
    <p>Usa la misma cuenta con la que entras a la app.</p>
    <button type="button" class="boton contorno ancho-total" data-accion="google">Continuar con Google</button>
    <p class="separador"><span>o con tu correo</span></p>
    <form id="form-ingreso" class="formulario" novalidate>
      <label for="correo">Correo</label>
      <input id="correo" name="correo" type="email" autocomplete="email" required>
      <label for="clave">Contraseña</label>
      <input id="clave" name="clave" type="password" autocomplete="current-password" required>
      <p id="error" class="error" role="alert" hidden></p>
      <button type="submit" class="boton ancho-total">Iniciar sesión</button>
    </form>`,

  confirmar: (correo, seBorra) => `
    <h2>¿Eliminar la cuenta de ${correo}?</h2>
    <p>Esto no se puede deshacer. Se borrará:</p>
    <ul class="lista-borrado">${seBorra.map((t) => `<li>${t}</li>`).join('')}</ul>
    <form id="form-eliminar" class="formulario" novalidate>
      <label class="casilla"><input id="entiendo" type="checkbox"> Entiendo que mis datos se borrarán para siempre.</label>
      <p id="error" class="error" role="alert" hidden></p>
      <button type="submit" class="boton peligro ancho-total" disabled>Eliminar mi cuenta para siempre</button>
    </form>
    <button type="button" class="enlace-boton" data-accion="salir">No, cerrar sesión</button>`,

  listo: () => `
    <h2>Tu cuenta fue eliminada</h2>
    <p>Borramos tu cuenta y todos tus datos. Si instalaste la app, ya puedes desinstalarla.</p>
    <a class="boton" href="index.html">Volver al inicio</a>`,

  // Ayudantes de la vista
  mostrarError(panel, texto) { const e = panel.querySelector('#error'); e.textContent = texto; e.hidden = false; },
  ocupado(boton, texto) { boton.disabled = true; boton.dataset.texto = boton.textContent; boton.textContent = texto; },
  libre(boton) { boton.disabled = false; if (boton.dataset.texto) boton.textContent = boton.dataset.texto; },
};
