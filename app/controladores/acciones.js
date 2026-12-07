/* CONTROLADOR: enlaces que todavía no tienen página (privacidad, términos y
   contacto). Muestran un aviso breve. La descarga y la eliminación de cuenta
   ya son enlaces reales y no pasan por aquí. */
EP.controladores.acciones = {
  iniciar(sitio, vista) {
    const el = document.getElementById('aviso');
    let reloj;
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-accion]');
      if (!b) return;
      clearTimeout(reloj);
      vista.mostrar(el, sitio.mensajes[b.dataset.accion]);
      reloj = setTimeout(() => vista.ocultar(el), 5000);
    });
  },
};
