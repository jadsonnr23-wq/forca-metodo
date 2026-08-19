(function () {
  "use strict";

  var form = document.getElementById("form-interesse");
  var status = document.getElementById("form-status");
  var success = document.getElementById("form-success");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var dados = {
        nome: document.getElementById("nome").value.trim(),
        email: document.getElementById("email").value.trim(),
        whatsapp: document.getElementById("whatsapp").value.trim(),
        objetivo: document.getElementById("objetivo").value.trim(),
        experiencia: document.getElementById("experiencia").value,
        informacoes: document.getElementById("informacoes").value.trim()
      };

      var mensagem =
        "Olá! Tenho interesse na consultoria.\n\n" +
        "*Nome:* " + dados.nome + "\n" +
        "*E-mail:* " + dados.email + "\n" +
        "*WhatsApp:* " + dados.whatsapp + "\n" +
        "*Objetivo principal:* " + dados.objetivo + "\n" +
        "*Experiência com treinamento de força:* " + dados.experiencia;

      if (dados.informacoes) {
        mensagem += "\n*Informações adicionais:* " + dados.informacoes;
      }

      var url = "https://wa.me/5597984388105?text=" + encodeURIComponent(mensagem);
      window.open(url, "_blank", "noopener");

      status.textContent = "";
      status.className = "form-status";
      form.hidden = true;
      success.hidden = false;
    });
  }

  var modal = document.getElementById("modal-privacidade");

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  var links = document.querySelectorAll("[data-accordion-link]");
  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      openModal();
    });
  });

  if (modal) {
    var closeBtn = modal.querySelector("[data-close-modal]");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }
})();
