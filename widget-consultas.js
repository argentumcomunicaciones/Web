/**
 * ElectroLab Educativa — Asistente Flotante de Consulta Guiada
 * Componente autocontenido para index.html, academia.html y páginas de servicios.
 * No interfiere con app.js, auth.js, carrito, modales ni rutas /api/.
 */
(function () {
  'use strict';

  const WA_NUMBER = '5491123065347';
  const CONTACT_EMAIL = 'info@electrolabeducativa.com.ar';

  const MAIL_ICON_SVG =
    '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';

  const WA_ICON_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>';

  const B2B_OPTIONS = {
    cctv: {
      num: '1',
      title: 'Mantenimiento CCTV y Abonos',
      subtitle: 'Consorcios, Barrios, Empresas, Clubes y Colegios',
      area: 'Mantenimiento CCTV y Abonos (Predictivo / Correctivo)',
      field1Label: 'Localidad / Consorcio, Barrio o Empresa',
      field1Placeholder: 'Ej: Pilar — Consorcio / Barrio Privado / Empresa...',
      field2Label: 'Cantidad aprox. de cámaras y necesidad',
      field2Placeholder: 'Ej: 16 cámaras IP, consulta por abono predictivo o reparación...'
    },
    auditoria: {
      num: '2',
      title: 'Auditoría Energética / Pre-Solar',
      subtitle: 'Residencias, Barrios Cerrados y PyMEs',
      area: 'Auditoría de Eficiencia Energética y Calidad de Energía (Pre-Solar)',
      field1Label: 'Localidad / Residencia, Barrio o PyME',
      field1Placeholder: 'Ej: Escobar — Vivienda en barrio cerrado / PyME...',
      field2Label: 'Tipo de propiedad / Consumo u objetivo',
      field2Placeholder: 'Ej: Reducir factura eléctrica y dimensionar sistema solar On-Grid/Off-Grid...'
    },
    b2b: {
      num: '3',
      title: 'Capacitación Técnica para Empresas (B2B)',
      subtitle: 'Plantas Industriales, Gremios y Equipos Técnicos',
      area: 'Capacitación Técnica para Empresas (B2B)',
      field1Label: 'Empresa / Parque Industrial y Localidad',
      field1Placeholder: 'Ej: Parque Industrial Pilar / Campana — Empresa...',
      field2Label: 'Cantidad aprox. de técnicos y temas',
      field2Placeholder: 'Ej: 12 técnicos — Normativa AEA 90364, instrumentación, fuentes, LTspice...'
    },
    kits: {
      num: '4',
      title: 'Kits de Laboratorio para Colegios',
      subtitle: 'Hardware ESP32/Arduino + Aula Virtual y Docentes',
      area: 'Kits de Laboratorio Portátil + Plataforma para Colegios',
      field1Label: 'Institución / Colegio y Localidad',
      field1Placeholder: 'Ej: Escuela Técnica / Colegio — Escobar / Zona Norte...',
      field2Label: 'Cantidad aprox. de alumnos o kits',
      field2Placeholder: 'Ej: Lote de 20 kits ESP32/Arduino + capacitación docente...'
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initWidget() {
    if (document.getElementById('electrolab-guided-widget')) return;

    const root = document.createElement('aside');
    root.id = 'electrolab-guided-widget';
    root.className = 'elw-root';
    root.setAttribute('aria-label', 'Asistente de Consulta Guiada');

    root.innerHTML = `
      <div id="elw-panel" class="elw-panel" role="dialog" aria-modal="false" aria-labelledby="elw-title" aria-hidden="true">
        <div class="elw-header">
          <div class="elw-header-title-wrap">
            <div class="elw-header-badge">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
              </svg>
            </div>
            <div>
              <span class="elw-header-kicker">ElectroLab Educativa</span>
              <h3 id="elw-title" class="elw-header-title">Asistente de Consulta Guiada</h3>
            </div>
          </div>
          <button type="button" id="elw-close-btn" class="elw-close" aria-label="Cerrar asistente" title="Cerrar">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div id="elw-body" class="elw-body"></div>
      </div>

      <button type="button" id="elw-trigger" class="elw-trigger" aria-expanded="false" aria-controls="elw-panel" title="Abrir asistente de consultas técnicas">
        <span class="elw-trigger-icon">
          ${WA_ICON_SVG}
          <span class="elw-status-dot"></span>
        </span>
        <span class="elw-trigger-text">
          <span class="elw-trigger-eyebrow">Consultas Técnicas</span>
          <span class="elw-trigger-label">¿En qué te ayudamos?</span>
        </span>
      </button>
    `;

    document.body.appendChild(root);

    const panel = document.getElementById('elw-panel');
    const body = document.getElementById('elw-body');
    const trigger = document.getElementById('elw-trigger');
    const closeBtn = document.getElementById('elw-close-btn');
    let isOpen = false;
    let currentStep = 'menu';

    function setOpen(next, resetOnClose) {
      isOpen = next;
      panel.classList.toggle('elw-open', isOpen);
      panel.setAttribute('aria-hidden', String(!isOpen));
      trigger.setAttribute('aria-expanded', String(isOpen));
      if (!isOpen && resetOnClose) {
        currentStep = 'menu';
        renderMenu();
      }
    }

    function renderMenu() {
      currentStep = 'menu';
      body.innerHTML = `
        <p class="elw-intro">Seleccioná el área de tu consulta para derivarte al canal correcto:</p>
        <div class="elw-options">
          <button type="button" class="elw-opt-btn" data-elw-opt="cctv">
            <span class="elw-opt-main">
              <span class="elw-opt-num">1</span>
              <span>
                <span class="elw-opt-title">Mantenimiento CCTV y Abonos</span>
                <span class="elw-opt-sub">Consorcios, Barrios, Empresas</span>
              </span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </button>

          <button type="button" class="elw-opt-btn" data-elw-opt="auditoria">
            <span class="elw-opt-main">
              <span class="elw-opt-num">2</span>
              <span>
                <span class="elw-opt-title">Auditoría Energética / Pre-Solar</span>
                <span class="elw-opt-sub">Residencias, Barrios Cerrados y PyMEs</span>
              </span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </button>

          <button type="button" class="elw-opt-btn" data-elw-opt="b2b">
            <span class="elw-opt-main">
              <span class="elw-opt-num">3</span>
              <span>
                <span class="elw-opt-title">Capacitación Técnica para Empresas (B2B)</span>
                <span class="elw-opt-sub">Escobar, Pilar, Campana y Gremios</span>
              </span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </button>

          <button type="button" class="elw-opt-btn" data-elw-opt="kits">
            <span class="elw-opt-main">
              <span class="elw-opt-num">4</span>
              <span>
                <span class="elw-opt-title">Kits de Laboratorio para Colegios</span>
                <span class="elw-opt-sub">Escuelas técnicas, robótica e IoT</span>
              </span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </button>

          <button type="button" class="elw-opt-btn elw-opt-academia" data-elw-opt="academia">
            <span class="elw-opt-main">
              <span class="elw-opt-num">5</span>
              <span>
                <span class="elw-opt-title">Cursos Online, Guías PDF / LTspice y Asesoría 1 a 1</span>
                <span class="elw-opt-sub">Acceso inmediato sin esperas</span>
              </span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </button>

          <a href="mailto:${CONTACT_EMAIL}?subject=Consulta%20ElectroLab%20Educativa" id="elw-mail-link" class="elw-opt-btn elw-opt-mail">
            <span class="elw-opt-main">
              <span class="elw-opt-num">${MAIL_ICON_SVG}</span>
              <span>
                <span class="elw-opt-title">Enviar Correo Electrónico</span>
                <span class="elw-opt-sub">${CONTACT_EMAIL}</span>
              </span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      `;

      const mailLink = document.getElementById('elw-mail-link');
      if (mailLink) {
        mailLink.addEventListener('click', function (e) {
          e.stopPropagation();
        });
      }

      body.querySelectorAll('[data-elw-opt]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          const key = btn.getAttribute('data-elw-opt');
          if (key === 'academia') {
            renderAcademiaView();
          } else if (B2B_OPTIONS[key]) {
            renderFormView(key);
          }
          setOpen(true, false);
        });
      });
    }

    function renderAcademiaView() {
      currentStep = 'academia';
      body.innerHTML = `
        <button type="button" class="elw-back" id="elw-back-btn">&larr; Volver</button>
        <div class="elw-topic-box">
          <span class="elw-topic-tag">Autogestión Inmediata</span>
          <span class="elw-topic-name">Cursos Online, Guías PDF / LTspice y Asesoría 1 a 1</span>
        </div>
        <div class="elw-links">
          <a href="./aula.html?curso=curso-1&leccion=1&demo=1" class="elw-link-card elw-link-primary">
            <span>
              <span class="elw-link-title">Probar Clase 1 Gratis (Sin registro)</span>
              <span class="elw-link-desc">Ingresá directo a la Lección 1 del Curso 1</span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </a>

          <a href="./academia.html" class="elw-link-card">
            <span>
              <span class="elw-link-title">Ver Cursos y Pack de 48 Guías PDF + .ASC</span>
              <span class="elw-link-desc">Temarios, simulaciones LTspice y medios de pago</span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </a>

          <a href="./academia.html#asesoria" id="elw-asesoria-link" class="elw-link-card">
            <span>
              <span class="elw-link-title">Agendar Asesoría Técnica 1 a 1 ($ 30.000 ARS)</span>
              <span class="elw-link-desc">Sesión de 60 min por Google Meet + grabación</span>
            </span>
            <span class="elw-opt-arrow" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      `;

      document.getElementById('elw-back-btn').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        renderMenu();
        setOpen(true, false);
      });

      const asesoriaLink = document.getElementById('elw-asesoria-link');
      if (asesoriaLink) {
        asesoriaLink.addEventListener('click', function (e) {
          e.stopPropagation();
          const localTarget = document.getElementById('asesoria');
          if (localTarget) {
            setOpen(false, true);
          }
        });
      }
    }

    function renderFormView(key) {
      currentStep = key;
      const cfg = B2B_OPTIONS[key];
      body.innerHTML = `
        <button type="button" class="elw-back" id="elw-back-btn">&larr; Volver</button>
        <div class="elw-topic-box">
          <span class="elw-topic-tag">Paso previo a WhatsApp · Opción ${cfg.num}</span>
          <span class="elw-topic-name">${escapeHtml(cfg.title)}</span>
        </div>
        <form id="elw-guided-form" class="elw-form">
          <div class="elw-field">
            <label for="elw-f1">${escapeHtml(cfg.field1Label)} *</label>
            <input id="elw-f1" type="text" required autocomplete="organization" placeholder="${escapeHtml(cfg.field1Placeholder)}">
          </div>
          <div class="elw-field">
            <label for="elw-f2">${escapeHtml(cfg.field2Label)} *</label>
            <textarea id="elw-f2" rows="3" required placeholder="${escapeHtml(cfg.field2Placeholder)}"></textarea>
          </div>
          <button type="submit" class="elw-submit">
            ${WA_ICON_SVG}
            <span>Continuar a WhatsApp</span>
          </button>
          <p class="elw-note">Se abrirá WhatsApp (+54 9 11 2306-5347) con tu consulta técnica estructurada.</p>
        </form>
      `;

      document.getElementById('elw-back-btn').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        renderMenu();
        setOpen(true, false);
      });

      const f1 = document.getElementById('elw-f1');
      if (f1) {
        setTimeout(function () {
          if (isOpen && currentStep === key) f1.focus();
        }, 60);
      }

      const form = document.getElementById('elw-guided-form');
      form.addEventListener('click', function (e) {
        e.stopPropagation();
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const v1 = (document.getElementById('elw-f1').value || '').trim();
        const v2 = (document.getElementById('elw-f2').value || '').trim();
        if (!v1 || !v2) return;

        const message =
          'Hola Daniel, te escribo desde la web de ElectroLab Educativa por: ' + cfg.area + '.\n' +
          '• Zona / Entidad: ' + v1 + '\n' +
          '• Detalle: ' + v2;

        const waUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        setOpen(false, true);
      });
    }

    renderMenu();

    // Evitar propagación de clics internos hacia el listener global del documento
    panel.addEventListener('click', function (e) {
      e.stopPropagation();
    });

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isOpen) {
        setOpen(false, true);
      } else {
        renderMenu();
        setOpen(true, false);
      }
    });

    closeBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false, true);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) {
        setOpen(false, true);
      }
    });

    document.addEventListener('click', function (e) {
      if (!isOpen) return;
      const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
      const clickedInside = path.indexOf(root) !== -1 || root.contains(e.target);
      if (!clickedInside) {
        setOpen(false, true);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  } else {
    initWidget();
  }
})();
