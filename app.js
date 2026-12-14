(function () {
  var RESPUESTAS = {
    correr: 'Dolor al caminar o correr: solemos revisar la pisada, el calzado y la carga del pie. Un estudio de la marcha ayuda a ver de dónde viene la molestia.',
    una: 'Uña clavada o dura: revisamos la uña y la piel alrededor, y explicamos las opciones de tratamiento según el caso.',
    callo: 'Callos o durezas: se valoran las zonas de apoyo y la causa de la presión. El tratamiento depende del diagnóstico.',
    nino: 'Pie infantil: revisamos el desarrollo del pie y la marcha, y explicamos a la familia lo que vemos y qué seguimiento conviene.',
    plantilla: 'Molestia al pisar: una valoración del apoyo puede indicar si una plantilla a medida es una opción. Se decide en consulta.'
  };

  var respuesta = document.getElementById('respuesta');
  document.querySelectorAll('[data-sintoma]').forEach(function (boton) {
    boton.addEventListener('click', function () {
      document.querySelectorAll('[data-sintoma]').forEach(function (b) { b.classList.remove('activo'); b.setAttribute('aria-pressed', 'false'); });
      boton.classList.add('activo');
      boton.setAttribute('aria-pressed', 'true');
      respuesta.innerHTML = '<p>' + RESPUESTAS[boton.dataset.sintoma] + '</p>';
    });
  });

  var formulario = document.getElementById('formReserva');
  var vista = document.getElementById('vistaWhatsapp');
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    var datos = new FormData(formulario);
    var texto = 'Hola, quiero cita para ' + datos.get('servicio') + ' el ' + datos.get('dia') + ' a las ' + datos.get('hora') + '.';
    vista.innerHTML = '<p class="etiqueta">Vista previa</p>' +
      '<p class="burbuja">' + texto + '</p>' +
      '<p class="nota-simulada">Simulación: este mensaje no se envía a ningún número.</p>';
  });
})();
