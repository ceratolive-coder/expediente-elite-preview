/* Expediente Élite · mejoras progresivas. Sin dependencias, sin cookies, sin tracking.
   El sitio funciona sin este archivo. */
(function () {
  "use strict";

  /* ── ACTUALIZAR VIDEO ───────────────────────────────────────────────────
     Cuando el expediente 01 esté subido a YouTube, pega aquí la URL del
     video (por ejemplo: "https://www.youtube.com/watch?v=XXXXXXXXXXX").
     Todos los enlaces con data-video-link apuntarán al video. Mientras
     esté vacío, apuntan al canal @ExpedienteÉlite.                              */
  var VIDEO_URL = "https://www.youtube.com/watch?v=uRhXEiFZHAo";

  /* ── Canal oficial (no cambiar salvo que cambie el handle) ────────────── */
  var CHANNEL_URL = "https://www.youtube.com/@Expediente%C3%89lite";

  var videoLinks = document.querySelectorAll("[data-video-link]");
  for (var i = 0; i < videoLinks.length; i++) {
    videoLinks[i].setAttribute("href", VIDEO_URL || CHANNEL_URL);
    videoLinks[i].setAttribute("target", "_blank");
    videoLinks[i].setAttribute("rel", "noopener");
  }

  /* ── Formulario de suscripción ──────────────────────────────────────────
     FormSubmit no siempre responde a tiempo. El envío se hace por fetch con
     un timeout; si falla, se abre el correo con el mensaje ya escrito y se
     deja un enlace mailto visible. Si el fetch funciona, se confirma aquí.
     Sin JavaScript, el <form> hace POST nativo a FormSubmit (con el mailto
     visible como alternativa).                                                 */
  var EMAIL = "contacto@leart.group";
  var TIMEOUT_MS = 7000;

  function buildMailto(email, origin) {
    var subject = "Alta en la lista de Expediente Élite";
    var body =
      "Hola,\n\n" +
      "Quiero recibir avisos de Expediente Élite (nuevos expedientes, Códice y herramientas).\n\n" +
      "Correo: " +
      (email || "(escribir aquí)") +
      "\nOrigen: " +
      (origin || "web") +
      "\nConsentimiento: sí, acepto recibir avisos y he leído la política de privacidad.\n\n" +
      "Gracias.";
    return (
      "mailto:" +
      EMAIL +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  }

  function setStatus(form, text, kind) {
    var status = form.querySelector(".form-status");
    if (!status) {
      return;
    }
    if (!text) {
      status.hidden = true;
      status.textContent = "";
      status.className = "form-status";
      return;
    }
    status.hidden = false;
    status.textContent = text;
    status.className = "form-status" + (kind ? " is-" + kind : "");
  }

  function fallbackToMail(form, email, origin) {
    var mailto = buildMailto(email, origin);
    var fallbackLink = form.querySelector("[data-mailto-fallback]");
    if (fallbackLink) {
      fallbackLink.setAttribute("href", mailto);
    }
    setStatus(
      form,
      "No pudimos enviar el formulario desde el navegador. Te abrimos tu correo con el mensaje listo; si no se abre, escríbenos a " +
        EMAIL +
        ".",
      "error"
    );
    try {
      window.location.href = mailto;
    } catch (error) {
      /* El enlace visible sigue disponible. */
    }
  }

  var forms = document.querySelectorAll("form.signup-form");
  for (var f = 0; f < forms.length; f++) {
    (function (form) {
      form.addEventListener("submit", function (event) {
        var emailInput = form.querySelector('input[name="email"]');
        var email = emailInput ? emailInput.value.trim() : "";
        var originInput = form.querySelector('input[name="origen"]');
        var origin = originInput ? originInput.value : "";
        var submit = form.querySelector('button[type="submit"]');
        var fields = form.querySelector(".form-fields");
        var success = form.querySelector(".form-success");
        var fallback = form.querySelector(".form-fallback");

        /* Sin fetch/AbortController: se deja el POST nativo del formulario. */
        if (!window.fetch || !window.AbortController) {
          return;
        }

        event.preventDefault();
        if (form.getAttribute("data-sending") === "true") {
          return;
        }
        form.setAttribute("data-sending", "true");

        if (submit) {
          submit.disabled = true;
          submit.setAttribute("data-label", submit.innerHTML);
          submit.textContent = "Enviando…";
        }
        setStatus(form, "Enviando tu solicitud…", "loading");

        /* Se leen los campos del propio form (sin depender de FormData.forEach).
           _next es solo para el POST nativo; en AJAX estorba. */
        var payload = {};
        for (var el = 0; el < form.elements.length; el++) {
          var field = form.elements[el];
          if (!field.name || field.name === "_next" || field.name === "_honey") {
            continue;
          }
          if (field.type === "checkbox" && !field.checked) {
            continue;
          }
          if (field.type === "submit" || field.type === "button") {
            continue;
          }
          payload[field.name] = field.value;
        }

        var action = form.getAttribute("action") || "https://formsubmit.co/" + EMAIL;
        var ajaxAction = action.replace("https://formsubmit.co/", "https://formsubmit.co/ajax/");
        var controller = new AbortController();
        var timer = window.setTimeout(function () {
          controller.abort();
        }, TIMEOUT_MS);

        function restoreButton() {
          if (submit) {
            submit.disabled = false;
            var label = submit.getAttribute("data-label");
            if (label) {
              submit.innerHTML = label;
            } else {
              submit.textContent = "Avísame";
            }
          }
        }

        fetch(ajaxAction, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload),
          signal: controller.signal
        })
          .then(function (response) {
            if (!response.ok) {
              throw new Error("HTTP " + response.status);
            }
            return response.json();
          })
          .then(function (data) {
            /* Solo se confirma si FormSubmit devuelve success: "true". Si no
               (p. ej. primera activación pendiente o respuesta rara), se cae
               al mailto con el mensaje ya escrito. */
            if (!data || String(data.success).toLowerCase() !== "true") {
              throw new Error("FormSubmit no confirmó el envío");
            }
            /* Envío aceptado: confirmación en la misma tarjeta. */
            form.removeAttribute("data-sending");
            if (fields) {
              fields.hidden = true;
            }
            if (success) {
              success.hidden = false;
            }
            if (fallback) {
              fallback.hidden = true;
            }
            setStatus(form, "");
          })
          .catch(function () {
            form.removeAttribute("data-sending");
            restoreButton();
            fallbackToMail(form, email, origin);
          })
          .then(function () {
            window.clearTimeout(timer);
          });
      });
    })(forms[f]);
  }
})();
