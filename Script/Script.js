const slides = document.querySelectorAll(".hero img");
let index = 0;

function showNextSlide() {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}

setInterval(showNextSlide, 5000); // cada 5s cambia imagen

// Menú hamburguesa
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("show");
});

// --- LÓGICA FORM ---
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("miFormulario");
  const botonEnviar = document.getElementById("botonEnviar");
  const PREFIJO_TELEFONO = "+51 ";
  // Longitud total esperada (4 caracteres del prefijo + 9 dígitos + 2 guiones = 15)
  const LONGITUD_TOTAL_VALIDA = PREFIJO_TELEFONO.length + 9 + 2;

  const inputs = {
    nombre: document.getElementById("nombre"),
    correo: document.getElementById("correo"),
    mensaje: document.getElementById("mensaje"),
    telefono: document.getElementById("telefono"),
    aceptoPolitica: document.getElementById("aceptoPolitica"),
  };
  const errores = {
    nombre: document.getElementById("error-nombre"),
    correo: document.getElementById("error-correo"),
    mensaje: document.getElementById("error-mensaje"),
    telefono: document.getElementById("error-telefono"),
    aceptoPolitica: document.getElementById("error-aceptoPolitica"),
  };

  let camposValidos = {
    nombre: false,
    correo: false,
    mensaje: false,
    telefono: false, // Inicia como falso, ya que esperamos 9 dígitos
    aceptoPolitica: false,
  };

  // ===========================================
  // FUNCIONES AUXILIARES
  // ===========================================

  function actualizarBotonEnviar() {
    // Verifica si TODOS los valores en camposValidos son true
    const todoValido = Object.values(camposValidos).every(
      (val) => val === true
    );
    botonEnviar.disabled = !todoValido;
  }

  // ===========================================
  // VALIDACIÓN Y FORMATO DE TELÉFONO (+51 XXX-XXX-XXX)
  // ===========================================

  function restringirNumeros(e) {
    // Permite teclas de control (BackSpace, flechas, etc.)
    if (e.key.length === 1 && (e.key < "0" || e.key > "9")) {
      e.preventDefault();
    }
  }

  function formatearTelefono() {
    const input = inputs.telefono;
    // 1. Limpia todo lo que no sea número del valor
    let valor = input.value.replace(/\D/g, "");

    // 2. Asegura que el valor comience con '51'
    if (valor.substring(0, 2) !== "51") {
      valor = "51" + valor;
    }

    // 3. Trabaja solo con los 9 dígitos después del '51'
    let soloDigitos = valor.substring(2, 11); // Limita a 9 dígitos

    let formateado = PREFIJO_TELEFONO; // "+51 "

    // 4. Aplica el formato 3-3-3
    if (soloDigitos.length > 0) {
      formateado += soloDigitos.slice(0, 3);
    }
    if (soloDigitos.length > 3) {
      formateado += "-" + soloDigitos.slice(3, 6);
    }
    if (soloDigitos.length > 6) {
      formateado += "-" + soloDigitos.slice(6, 9);
    }

    input.value = formateado;
    validarTelefono();
  }

  function validarTelefono() {
    const input = inputs.telefono;
    const error = errores.telefono;
    let valido = true;

    // Limpiamos de guiones, espacios y prefijo para contar solo los dígitos (solo 9 esperados)
    const digitos = input.value.replace(/\D/g, "").substring(2);

    if (
      input.value.trim() === PREFIJO_TELEFONO.trim() ||
      input.value.trim() === PREFIJO_TELEFONO
    ) {
      error.textContent = "El número de teléfono es obligatorio.";
      valido = false;
    } else if (digitos.length !== 9) {
      error.textContent =
        "Debe ingresar exactamente 9 dígitos después del +51.";
      valido = false;
    } else {
      error.textContent = "";
    }

    camposValidos.telefono = valido;
    actualizarBotonEnviar();
  }

  // ===========================================
  // VALIDACIÓN DE OTROS CAMPOS
  // ===========================================

  function validarNombre() {
    const input = inputs.nombre;
    const error = errores.nombre;
    let valido = true;

    if (input.value.trim().length === 0) {
      error.textContent = "El nombre es obligatorio.";
      valido = false;
    } else if (input.value.length > 20) {
      error.textContent = "El nombre no debe exceder 20 caracteres.";
      valido = false;
    } else {
      error.textContent = "";
    }

    camposValidos.nombre = valido;
    actualizarBotonEnviar();
  }

  function validarCorreo() {
    const input = inputs.correo;
    const error = errores.correo;
    let valido = true;
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (input.value.trim().length === 0) {
      error.textContent = "El correo es obligatorio.";
      valido = false;
    } else if (!regexCorreo.test(input.value)) {
      error.textContent =
        "Ingrese un formato de correo válido (ejemplo@dominio.com).";
      valido = false;
    } else {
      error.textContent = "";
    }

    camposValidos.correo = valido;
    actualizarBotonEnviar();
  }

  function validarMensaje() {
    const input = inputs.mensaje;
    const error = errores.mensaje;
    let valido = true;

    if (input.value.trim().length === 0) {
      error.textContent = "El mensaje es obligatorio.";
      valido = false;
    } else if (input.value.length > 20) {
      error.textContent = "El mensaje no debe exceder 20 caracteres.";
      valido = false;
    } else {
      error.textContent = "";
    }

    camposValidos.mensaje = valido;
    actualizarBotonEnviar();
  }

  function validarCheckbox() {
    const input = inputs.aceptoPolitica;
    const error = errores.aceptoPolitica;
    let valido = input.checked;

    if (!valido) {
      error.textContent = "Debes aceptar la política de privacidad.";
    } else {
      error.textContent = "";
    }

    camposValidos.aceptoPolitica = valido;
    actualizarBotonEnviar();
  }

  // ===========================================
  // INICIALIZACIÓN Y EVENT LISTENERS
  // ===========================================

  // 1. Configuración del Teléfono
  inputs.telefono.value = PREFIJO_TELEFONO;
  inputs.telefono.addEventListener("keydown", restringirNumeros); // Evita caracteres no numéricos
  inputs.telefono.addEventListener("input", formatearTelefono); // Formatea mientras escribe
  inputs.telefono.addEventListener("blur", validarTelefono); // Valida al salir

  // 2. Eventos 'blur' para el resto de los campos
  inputs.nombre.addEventListener("blur", validarNombre);
  inputs.correo.addEventListener("blur", validarCorreo);
  inputs.mensaje.addEventListener("blur", validarMensaje);

  // 3. Evento 'change' para el checkbox
  inputs.aceptoPolitica.addEventListener("change", validarCheckbox);

  // 4. Validaciones iniciales para establecer el estado del botón
  validarNombre();
  validarCorreo();
  validarMensaje();
  validarTelefono();
  validarCheckbox();

  // 5. Manejo del envío del formulario
  form.addEventListener("submit", (e) => {
    // Asegura que todos los campos se validen una última vez al intentar enviar
    validarNombre();
    validarCorreo();
    validarMensaje();
    validarTelefono();
    validarCheckbox();

    if (botonEnviar.disabled) {
      e.preventDefault();
      alert("Por favor, revisa los campos con errores antes de enviar.");
    } else {
      e.preventDefault(); // Evita el envío real por ahora
      alert("¡Formulario enviado con éxito!");
      // Aquí iría el código para enviar los datos (fetch, AJAX, etc.)
    }
  });
});
