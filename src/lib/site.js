// Marcado del sitio, tomado tal cual del diseño original.

export const navItems = [
  { href: '/', label: 'Inicio' },
  { href: '/quienes-somos', label: 'Quiénes somos' },
  { href: '/como-ayudar', label: 'Cómo ayudar' },
  { href: '/contacto', label: 'Contacto' }
];

export const icon = (name, size = 24) => {
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  const paths = {
    arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    heart: '<path d="M20.8 8.8c0 5.5-8.8 10.2-8.8 10.2S3.2 14.3 3.2 8.8C3.2 5.9 5.3 4 7.9 4c1.9 0 3.3 1 4.1 2.4C12.8 5 14.2 4 16.1 4c2.6 0 4.7 1.9 4.7 4.8Z"/>',
    hand: '<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10m0-7a1.5 1.5 0 0 1 3 0v7m0-5a1.5 1.5 0 0 1 3 0v6m0-3a1.5 1.5 0 0 1 3 0v5.3C19 18.5 16.5 21 12.8 21h-.6C8.8 21 6.7 19.3 5.8 16.8L4 12.2a1.5 1.5 0 0 1 2.8-1.1L8 14"/>',
    bank: '<path d="m3 10 9-5 9 5M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18M2 10h20"/>',
    gift: '<path d="M20 12v8H4v-8m-1-4h18v4H3zm9 0v12M12 8H8.5A2.5 2.5 0 1 1 11 5.5V8Zm0 0h3.5A2.5 2.5 0 1 0 12 5.5V8Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M6.6 3.5 9 3l2 4.6-2 1.7a14.3 14.3 0 0 0 5.7 5.7l1.7-2L21 15l-.5 2.4a2.5 2.5 0 0 1-2.7 1.9C10.2 18.4 5.6 13.8 4.7 6.2a2.5 2.5 0 0 1 1.9-2.7Z"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    spark: '<path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    shield: '<path d="M12 21s8-3.5 8-10V5l-8-3-8 3v6c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    external: '<path d="M14 5h5v5M19 5l-8 8"/><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>'
  };
  return `<svg ${common}>${paths[name] || paths.spark}</svg>`;
};

export const logoMark = (compact = false) => `
  <span class="logo-mark ${compact ? 'logo-mark--compact' : ''}" aria-hidden="true">
    <svg viewBox="0 0 70 70" role="img">
      <path class="logo-heart" d="M35 59S10 45.5 10 28.5C10 19.7 16.5 14 24.1 14c5.1 0 8.6 2.6 10.9 6.1C37.3 16.6 40.8 14 45.9 14 53.5 14 60 19.7 60 28.5 60 45.5 35 59 35 59Z"/>
      <circle class="logo-face" cx="35" cy="29" r="11.5"/>
      <path class="logo-hair" d="M24.5 28c.5-8.6 4.2-12.2 10.5-12.2S45 19.5 45.5 28c-2.1-2.8-5.3-4.3-10.5-4.3s-8.4 1.5-10.5 4.3Z"/>
      <path class="logo-glasses" d="M25.1 27.8h7.1v4h-7.1zm12.7 0h7.1v4h-7.1zM32.2 29.8h5.6"/>
      <path class="logo-smile" d="M31.2 36c2.3 1.8 5.3 1.8 7.6 0"/>
      <path class="logo-neck" d="M30.5 40.1v4.2m9-4.2v4.2"/>
    </svg>
  </span>`;


export const button = (href, label, kind = 'primary', extra = '') => `
  <a class="button button--${kind} ${extra}" href="${href}">
    <span>${label}</span>${kind === 'primary' ? icon('arrow', 18) : ''}
  </a>`;

export const sectionIntro = (eyebrow, title, copy, align = '') => `
  <div class="section-intro ${align ? `section-intro--${align}` : ''}" data-reveal>
    <p class="eyebrow">${eyebrow}</p>
    <h2>${title}</h2>
    ${copy ? `<p class="section-copy">${copy}</p>` : ''}
  </div>`;

export const pageHero = (eyebrow, title, copy) => `
  <section class="page-hero section-shell">
    <div class="page-hero__inner" data-reveal>
      <p class="eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      <p class="lead">${copy}</p>
    </div>
  </section>`;

export const metrics = (items, modifier = '') => `
  <div class="metrics ${modifier}" data-reveal>
    ${items.map((item) => `
      <div class="metric">
        <strong>${item.value}</strong>
        <span>${item.label}</span>
      </div>`).join('')}
  </div>`;

export function homePage() {
  return `
    <main>
      <section class="hero section-shell">
        <div class="hero__content" data-reveal>
          <p class="eyebrow">Una red de cuidado en Monterrey</p>
          <h1>Salvamos vidas <em>conectando</em> pacientes a tratamiento</h1>
          <p class="hero__copy">Acompañamos a personas con insuficiencia renal crónica para que encuentren el tratamiento, los recursos y la esperanza que necesitan.</p>
          <div class="hero__actions">
            ${button('/como-ayudar', 'Quiero ayudar')}
            ${button('/quienes-somos', 'Conoce nuestra historia', 'secondary')}
          </div>
          <div class="hero__note"><span class="note-dot"></span> Tu apoyo llega a pacientes de nuestra comunidad.</div>
        </div>
        <div class="hero__visual" data-reveal>
          <div class="visual-orbit visual-orbit--one"></div>
          <div class="visual-orbit visual-orbit--two"></div>
          <div class="heart-art">
            <div class="heart-art__halo"></div>
            <svg class="heart-art__svg" viewBox="0 0 440 440" role="img" aria-label="Ilustración de una mujer con lentes dentro de un corazón">
              <path class="art-heart" d="M220 368S67 286 67 184C67 125 110 88 162 88c34 0 57 17 72 41 15-24 38-41 72-41 52 0 105 37 105 96 0 102-153 184-153 184Z"/>
              <path class="art-heart-inner" d="M220 350S84 276 84 185c0-47 34-79 78-79 29 0 49 14 58 37 9-23 29-37 58-37 44 0 78 32 78 79 0 91-136 165-136 165Z"/>
              <path class="art-hair" d="M166 205c2-54 24-77 55-77s53 23 55 77c-12-20-30-30-55-30s-43 10-55 30Z"/>
              <circle class="art-face" cx="220" cy="218" r="62"/>
              <path class="art-glasses" d="M164 210h41v27h-41zm71 0h41v27h-41zm-30 14h30"/>
              <circle class="art-eye" cx="185" cy="222" r="3"/><circle class="art-eye" cx="255" cy="222" r="3"/>
              <path class="art-smile" d="M201 258c11 8 27 8 38 0"/>
              <path class="art-body" d="M155 349c8-56 33-79 65-79s57 23 65 79"/>
              <path class="art-collar" d="m198 275 22 28 22-28"/>
            </svg>
            <div class="art-caption"><span>SVN</span><small>cuidar es conectar</small></div>
          </div>
        </div>
      </section>

      <section class="story section-shell section-shell--white">
        <div class="story__aside" data-reveal>
          <span class="story__number">01</span>
          <div class="story__line"></div>
          <p>Una historia que comenzó en familia y hoy abraza a toda una comunidad.</p>
        </div>
        <div class="story__body" data-reveal>
          <p class="eyebrow">Nuestra razón de existir</p>
          <h2>Nació del dolor,<br /><em>crece con tu ayuda.</em></h2>
          <p>Salvando Vidas Noni nace del dolor, el amor y la impotencia. Honramos a quienes luchan contra la insuficiencia renal crónica brindando recursos, acceso médico y esperanza a quienes más lo necesitan en Monterrey. Cuando una familia enfrenta una enfermedad renal, cada día cambia. Salvando Vidas Noni nació para que ninguna persona tenga que atravesar ese camino en soledad, sin información o sin alternativas.</p>
          <div class="story__signature"><span class="signature-line"></span><span>Por tía Noni y por quienes siguen luchando.</span></div>
        </div>
      </section>

      <section class="impact section-shell">
        <div class="impact__top">
          ${sectionIntro('Nuestro trabajo en Monterrey', 'La insuficiencia renal crónica y nuestro trabajo en Monterrey', 'Cada día, más personas en Nuevo León enfrentan la insuficiencia renal crónica sin acceso a tratamiento debido a la falta de apoyo por parte del gobierno y la falta de recursos. Salvando Vidas Noni trabaja para cambiar eso, estamos contigo.')}
          <figure class="section-photo section-photo--tall" data-reveal>
            <img src="/images/inicio-trabajo-monterrey.jpg" width="640" height="960" loading="lazy" alt="Una enfermera sostiene con cariño la mano de una paciente" />
            <div class="impact__badge"><span>${icon('heart', 22)}</span><strong>ESTAMOS CONTIGO</strong><small>SALVANDO VIDAS NONI</small></div>
          </figure>
        </div>
        ${metrics([
          { value: '1 de 10', label: 'Personas podrían vivir con enfermedad renal sin saberlo, por eso queremos acercar apoyo a quienes más lo necesitan.' },
          { value: '6 años', label: 'De lucha de tía Noni que nos enseñaron el valor de la esperanza y hoy inspiran nuestra labor.' },
          { value: '1 equipo', label: 'Comprometido con acompañar cada historia con empatía, cariño y la convicción de que nadie debería enfrentar esta lucha en soledad.' },
          { value: '100%', label: 'De nuestros recursos destinados a apoyar a pacientes con tratamientos y medicamentos.' }
        ], 'metrics--home')}
      </section>

      <section class="callout section-shell section-shell--dark">
        <div data-reveal>
          <p class="eyebrow eyebrow--light">La ayuda se multiplica</p>
          <h2>Una donación puede convertirse en un día más de tratamiento.</h2>
        </div>
        <div class="callout__action" data-reveal>${button('/como-ayudar', 'Dona ahora')}</div>
      </section>
    </main>`;
}

export function aboutPage() {
  return `
    <main>
      ${pageHero('Quiénes somos', 'El inicio de todo...', 'Una historia de resistencia que se convirtió en una red de apoyo para pacientes renales en Monterrey.')}
      <section class="about-story section-shell section-shell--white">
        <div class="about-story__rail" data-reveal>
          <div class="year-chip">2018 <span>·</span> hoy</div>
          <div class="vertical-rule"></div>
          <p class="rail-note">Cuando la vida te cambia el plan, también puede revelarte un propósito.</p>
        </div>
        <div class="about-story__content" data-reveal>
          <p class="eyebrow">La historia de tía Noni</p>
          <h2>Le dieron seis meses.<br /><em>Ella eligió luchar seis años.</em></h2>
          <p>Salvando Vidas Noni nació en honor a nuestra querida tía Noni, quien luchó durante seis años contra la insuficiencia renal crónica. A pesar de recibir un pronóstico de tan solo seis meses de vida, nunca se rindió y, con el acompañamiento de médicos profesionales, logró prolongar su vida y compartir más tiempo con su familia.</p>
          <p>Durante esta difícil experiencia, gracias a Dios, nuestra familia contó con los recursos necesarios para hacer frente a la enfermedad. En el camino también formamos amistades inolvidables, pero lamentablemente muchas de esas familias no contaban con los medios económicos para continuar los tratamientos de sus seres queridos. Fuimos testigos de cómo, poco a poco, sus vidas se apagaban ante la falta de recursos. Esta realidad nos impulsó a crear una fundación con un propósito: que ninguna persona pierda la oportunidad de seguir viviendo por falta de recursos económicos o acceso a tratamiento médico. Hoy, desde Monterrey, queremos convertir la historia de tía Noni en esperanza y apoyo para quienes más lo necesitan.</p>
          <blockquote>“La esperanza también necesita una red que la sostenga.”</blockquote>
        </div>
      </section>

      <section class="principles section-shell">
        <div class="section-head">
        ${sectionIntro('Lo que nos mueve', 'Cuidar también es organizarse.', 'Trabajamos con cercanía, transparencia y la certeza de que cada paciente merece opciones reales.')}
          <figure class="section-photo section-photo--tall" data-reveal>
            <img src="/images/quienes-somos-organizarse.jpg" width="640" height="960" loading="lazy" alt="Manos de un profesional de salud sosteniendo la mano de una paciente en un hospital" />
          </figure>
        </div>
        <div class="principles__grid" data-reveal>
          <article class="principle-card"><span class="principle-card__index">01</span><div class="principle-card__icon">${icon('heart', 24)}</div><h3>Primero la persona</h3><p>Escuchamos la historia completa, no solo el diagnóstico.</p></article>
          <article class="principle-card"><span class="principle-card__index">02</span><div class="principle-card__icon">${icon('hand', 24)}</div><h3>Ayuda que llega</h3><p>Convertimos cada recurso en acompañamiento concreto y oportuno.</p></article>
          <article class="principle-card"><span class="principle-card__index">03</span><div class="principle-card__icon">${icon('shield', 24)}</div><h3>Transparencia local</h3><p>Estamos cerca para rendir cuentas y construir confianza.</p></article>
        </div>
      </section>

      <section class="achievements section-shell section-shell--blue">
        ${sectionIntro('Lo que hemos aprendido', 'Logros que salvan vidas', 'No medimos el impacto solo en cifras: lo medimos en momentos que una familia puede vivir con un poco más de tranquilidad.')}
        ${metrics([
          { value: '6 años', label: 'de inspiración constante' },
          { value: '1 propósito', label: 'claro: acompañar con dignidad' },
          { value: '100%', label: 'dedicación a nuestra comunidad' }
        ], 'metrics--achievements')}
      </section>
    </main>`;
}

export const faqItems = [
  ['¿Cuáles son las formas de donar?', 'Puedes donar en efectivo, por transferencia bancaria o en especie. Escríbenos para conocer los datos actualizados y encontrar la opción que te resulte más sencilla.'],
  ['¿A dónde van los fondos?', 'Los recursos se destinan directamente a apoyos y acompañamiento para pacientes con insuficiencia renal crónica en Monterrey.'],
  ['¿Puedo hacer una donación mensual?', 'Sí. Una aportación recurrente nos ayuda a planear mejor y sostener el apoyo durante todo el año. Contáctanos para configurarla.'],
  ['¿Cómo puedo ser voluntario?', 'Buscamos personas que quieran sumar tiempo, habilidades o redes de apoyo. Cuéntanos qué sabes hacer y encontraremos una forma de participar.'],
  ['¿Entregan recibos deducibles de impuestos?', 'Podemos orientarte sobre la documentación disponible para tu donación. Escríbenos y revisamos contigo el proceso correspondiente.'],
  ['¿Cómo puedo conocer el impacto de mi donación?', 'Te compartimos historias, avances y el destino de los recursos con la claridad que mereces como parte de esta red.']
];

export function helpPage() {
  return `
    <main>
      ${pageHero('Cómo ayudar', 'Tu donación salva vidas', 'Hay muchas maneras de convertir tu solidaridad en tratamiento, compañía y nuevas oportunidades para una familia.')}
      <section class="donation-options section-shell section-shell--white">
        <div class="section-head">
          ${sectionIntro('Elige tu manera de sumar', 'Tu ayuda puede tomar muchas formas.', 'Lo importante es que llegue con intención. Nosotros nos encargamos de convertirla en apoyo cercano para quienes lo necesitan.')}
          <figure class="section-photo section-photo--wide" data-reveal>
            <img src="/images/como-ayudar-donacion.jpg" width="1200" height="896" loading="lazy" alt="Pacientes recibiendo tratamiento de hemodiálisis en un hospital" />
          </figure>
        </div>
        <div class="donation-grid" data-reveal>
          <article class="donation-card donation-card--accent"><div class="donation-card__top"><span class="donation-card__icon">${icon('heart', 26)}</span><span class="donation-card__number">01</span></div><h3>Efectivo</h3><p>Una aportación directa para responder a las necesidades más urgentes.</p><a href="/contacto">Quiero donar ${icon('arrow', 16)}</a></article>
          <article class="donation-card"><div class="donation-card__top"><span class="donation-card__icon">${icon('bank', 26)}</span><span class="donation-card__number">02</span></div><h3>Transferencia</h3><p>Programa tu apoyo desde tu banco y ayúdanos a sostener el acompañamiento.</p><a href="/contacto">Pedir datos bancarios ${icon('arrow', 16)}</a></article>
          <article class="donation-card"><div class="donation-card__top"><span class="donation-card__icon">${icon('gift', 26)}</span><span class="donation-card__number">03</span></div><h3>En especie</h3><p>Comparte insumos, servicios o recursos que puedan hacer una diferencia.</p><a href="/contacto">Ver qué necesitamos ${icon('arrow', 16)}</a></article>
        </div>
      </section>

      <section class="donation-banner section-shell">
        <div class="donation-banner__inner" data-reveal>
          <div class="donation-banner__symbol">${logoMark(true)}</div>
          <div><p class="eyebrow eyebrow--light">Un gesto cambia una historia</p><h2>Dona ahora y marca la diferencia</h2><p>Tu apoyo ayuda a que una persona pueda concentrarse en seguir adelante.</p></div>
          <div class="donation-banner__action">${button('/contacto', 'Contáctenos')}</div>
        </div>
      </section>

      <section class="faq section-shell section-shell--white">
        ${sectionIntro('Preguntas frecuentes', 'Todo empieza con una pregunta.', 'Si no encuentras lo que buscas, escríbenos. Estamos aquí para orientarte.')}
        <div class="faq-grid" data-reveal>
          ${faqItems.map((item, index) => `<details class="faq-item" ${index === 0 ? 'open' : ''}><summary><span>${item[0]}</span><span class="faq-plus">${icon('plus', 18)}</span></summary><p>${item[1]}</p></details>`).join('')}
        </div>
      </section>
    </main>`;
}

export function contactPage() {
  return `
    <main>
      ${pageHero('Contacto', 'Ponte en contacto con Salvando Vidas Noni', 'Si tienes una pregunta, una idea o quieres sumar tu apoyo, nos encantará escucharte.')}
      <section class="contact-section section-shell section-shell--white">
        <div class="contact-info" data-reveal>
          <p class="eyebrow">Estamos para escucharte</p>
          <h2>Hagamos espacio para la esperanza.</h2>
          <p class="contact-info__copy">Una conversación puede ser el primer paso para encontrar la ayuda correcta. Escríbenos o visítanos en Monterrey.</p>
          <div class="contact-list">
            <a href="mailto:email@mybusiness.com" class="contact-item"><span>${icon('mail', 20)}</span><div><small>Correo electrónico</small><strong>email@mybusiness.com</strong></div></a>
            <a href="tel:+12345678900" class="contact-item"><span>${icon('phone', 20)}</span><div><small>Teléfono</small><strong>+12345678900</strong></div></a>
            <div class="contact-item"><span>${icon('pin', 20)}</span><div><small>Encuéntranos</small><strong>Churubusco 704, Col. Villas de Lindavista,<br />Monterrey, NL, CP 64540</strong></div></div>
          </div>
        </div>
        <div class="contact-form-wrap" data-reveal>
          <div class="form-head"><span>01 / 02</span><p>Cuéntanos cómo podemos ayudar</p></div>
          <form id="contact-form" class="contact-form">
            <label>Nombre<input type="text" name="name" placeholder="Tu nombre" autocomplete="name" required /></label>
            <label>Correo<input type="email" name="email" placeholder="tu@correo.com" autocomplete="email" required /></label>
            <label>Mensaje<textarea name="message" rows="5" placeholder="Escribe tu mensaje" required></textarea></label>
            <button class="button button--primary" type="submit"><span>Enviar mensaje</span>${icon('arrow', 18)}</button>
            <p class="form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </section>

      <section class="map-section">
        <div class="map-label section-shell"><div><p class="eyebrow">Estamos en Monterrey</p><h2>Un punto de encuentro.</h2></div><a href="https://www.openstreetmap.org/?mlat=25.7297&mlon=-100.3277#map=17/25.7297/-100.3277" target="_blank" rel="noreferrer">Abrir en mapa ${icon('external', 16)}</a></div>
        <iframe title="Mapa de ubicación de Salvando Vidas Noni en Monterrey" src="https://www.openstreetmap.org/export/embed.html?bbox=-100.343%2C25.720%2C-100.312%2C25.740&layer=mapnik&marker=25.7297%2C-100.3277" loading="lazy"></iframe>
      </section>
    </main>`;
}

export function header(path) {
  return `<header class="site-header"><div class="header-inner"><a class="brand" href="/" aria-label="Salvando Vidas Noni, inicio">${logoMark()}<span class="brand__text"><strong>Salvando Vidas</strong><small>Noni</small></span></a><nav class="desktop-nav" aria-label="Navegación principal">${navItems.map((item) => `<a class="${path === item.href ? 'is-active' : ''}" href="${item.href}" ${path === item.href ? 'aria-current="page"' : ''}>${item.label}</a>`).join('')}</nav><div class="header-actions"><a class="header-donate" href="/como-ayudar">Donar ahora ${icon('arrow', 16)}</a><button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false">${icon('menu', 24)}</button></div></div><div class="mobile-menu" aria-hidden="true"><nav aria-label="Navegación móvil">${navItems.map((item) => `<a href="${item.href}">${item.label}</a>`).join('')}${button('/como-ayudar', 'Donar ahora')}</nav></div></header>`;
}

export function footer() {
  return `<footer class="site-footer"><div class="footer-main section-shell"><div class="footer-brand"><a class="brand brand--footer" href="/">${logoMark(true)}<span class="brand__text"><strong>Salvando Vidas</strong><small>Noni</small></span></a><p>Conectamos pacientes a tratamiento y comunidad.</p></div><div class="footer-nav"><p class="footer-title">Explora</p>${navItems.map((item) => `<a href="${item.href}">${item.label}</a>`).join('')}</div><div class="footer-contact"><p class="footer-title">Hablemos</p><a href="mailto:email@mybusiness.com">email@mybusiness.com</a><a href="tel:+12345678900">+12345678900</a></div><div class="footer-cta">${button('/como-ayudar', 'Donar ahora')}</div></div><div class="footer-bottom section-shell"><span>© 2026 Salvando Vidas Noni. Todos los derechos reservados.</span><div><a href="/">Aviso de privacidad</a><a href="/">Términos de uso</a></div></div></footer>`;
}

