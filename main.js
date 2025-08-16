
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();
  const message = document.getElementById("formMessage");
  const submitButton = document.querySelector("button[type='submit']");

  // Expresión regular para validar el correo
  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

  if (emailRegex.test(email)) {
    // Mostrar estado de carga
    submitButton.disabled = true;
    submitButton.textContent = "Enviando...";
    
    // Remover clase de error si existía
    emailInput.classList.remove("error");
    
    //  aquí iría mi lógica de envío?????


    setTimeout(() => {
      //  éxito
      message.innerHTML = "✅ <strong>¡Correo enviado exitosamente!</strong><br>Te contactaremos pronto.";
      message.style.color = "#16a34a";
      message.style.backgroundColor = "#dcfce7";
      message.style.border = "1px solid #16a34a";
      message.style.borderRadius = "8px";
      message.style.padding = "12px";
      message.style.marginTop = "15px";
      message.style.fontWeight = "500";

      // Limpiar campo
      emailInput.value = "";
      
      // Restaurar botón
      submitButton.disabled = false;
      submitButton.textContent = "Enviar";

      // Ocultar mensaje tras 5 segundos
      setTimeout(() => {
        message.innerHTML = "";
        message.style.backgroundColor = "transparent";
        message.style.border = "none";
        message.style.padding = "0";
        message.style.marginTop = "10px";
      }, 5000);
    }, 1000); // Simula 1 segundo de envío

  } else {
    // clase de error al input
    emailInput.classList.add("error");
    
    // Mensaje de error
    message.innerHTML = "❌ <strong>Error:</strong> Ingresa un correo electrónico válido.";
    message.style.color = "#dc2626";
    message.style.backgroundColor = "#fee2e2";
    message.style.border = "1px solid #dc2626";
    message.style.borderRadius = "8px";
    message.style.padding = "12px";
    message.style.marginTop = "15px";
    message.style.fontWeight = "500";
    
    // Restaurar botón si estaba deshabilitado
    submitButton.disabled = false;
    submitButton.textContent = "Enviar";

    // Ocultar mensaje de error tras 4 segundos
    setTimeout(() => {
      message.innerHTML = "";
      message.style.backgroundColor = "transparent";
      message.style.border = "none";
      message.style.padding = "0";
      message.style.marginTop = "10px";
      emailInput.classList.remove("error");
    }, 4000);
  }
});

// Funcionalidad del botón "Scroll to Top"
window.addEventListener("scroll", function() {
  const scrollToTopBtn = document.getElementById("scrollToTop");
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});

document.getElementById("scrollToTop").addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Remover clase de error cuando el usuario empiece a escribir
document.getElementById("email").addEventListener("input", function() {
  this.classList.remove("error");
});