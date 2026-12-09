/* Guru footer: static markup lives in each page (links + data-ft keys); this file only supplies the text in
   ar / en / es / de, the language buttons, the year and the back-to-top button. Works on every page, incl. supply-chain. */
(function (w, d) {
  'use strict';
  var T = {
    ar: {
      addr: 'جمهورية مصر العربية - الإسكندرية - سموحة - تراس سموحة', desc: 'أدوات جاهزة وخدمات أتمتة وتحليل بيانات ومواقع إلكترونية، من مهندسين يبنون كل شيء بعناية.',
      talk: 'تواصل معنا', via: 'عبر واتساب أو البريد الإلكتروني', wa: 'واتساب', mail: 'البريد الإلكتروني',
      hProd: 'المنتجات والخدمات', aut: 'الأتمتة', data: 'تحليل البيانات', web: 'المواقع الإلكترونية', soon: 'قريبًا',
      hCo: 'الشركة', home: 'الرئيسية', about: 'من نحن', rev: 'آراء العملاء', work: 'نماذج من أعمالنا',
      hSup: 'الدعم والسياسات', refund: 'سياسة الاسترجاع', terms: 'الشروط والأحكام', privacy: 'سياسة الخصوصية', delivery: 'التسليم',
      hCon: 'تواصل', pay: 'تتم معالجة المدفوعات عبر بوابات دفع شريكة.',
      rights: 'جميع الحقوق محفوظة', lang: 'اللغة', top: 'العودة للأعلى', nav: 'روابط التذييل', langAria: 'اختيار اللغة'
    },
    en: {
      addr: 'Smouha Terrace, Smouha, Alexandria, Egypt', desc: 'Ready-made tools, automation, data analytics and websites, from engineers who build everything with care.',
      talk: 'Contact us', via: 'Via WhatsApp or email', wa: 'WhatsApp', mail: 'Email',
      hProd: 'Products & services', aut: 'Automation', data: 'Data Analytics', web: 'Websites', soon: 'Soon',
      hCo: 'Company', home: 'Home', about: 'About us', rev: 'Customer reviews', work: 'Our work',
      hSup: 'Support & policies', refund: 'Refund policy', terms: 'Terms & conditions', privacy: 'Privacy policy', delivery: 'Delivery',
      hCon: 'Get in touch', pay: 'Payments are processed through partner payment gateways.',
      rights: 'All rights reserved', lang: 'Language', top: 'Back to top', nav: 'Footer links', langAria: 'Choose language'
    },
    es: {
      addr: 'Smouha Terrace, Smouha, Alejandría, Egipto', desc: 'Herramientas listas, automatización, análisis de datos y sitios web, de ingenieros que construyen todo con cuidado.',
      talk: 'Contáctanos', via: 'Por WhatsApp o correo', wa: 'WhatsApp', mail: 'Correo electrónico',
      hProd: 'Productos y servicios', aut: 'Automatización', data: 'Análisis de datos', web: 'Sitios web', soon: 'Pronto',
      hCo: 'Empresa', home: 'Inicio', about: 'Quiénes somos', rev: 'Opiniones de clientes', work: 'Nuestros trabajos',
      hSup: 'Soporte y políticas', refund: 'Política de reembolso', terms: 'Términos y condiciones', privacy: 'Política de privacidad', delivery: 'Entrega',
      hCon: 'Contacto', pay: 'Los pagos se procesan a través de pasarelas de pago asociadas.',
      rights: 'Todos los derechos reservados', lang: 'Idioma', top: 'Volver arriba', nav: 'Enlaces del pie de página', langAria: 'Elegir idioma'
    },
    de: {
      addr: 'Smouha Terrace, Smouha, Alexandria, Ägypten', desc: 'Fertige Tools, Automatisierung, Datenanalyse und Websites von Ingenieuren, die alles mit Sorgfalt bauen.',
      talk: 'Kontakt aufnehmen', via: 'Per WhatsApp oder E-Mail', wa: 'WhatsApp', mail: 'E-Mail',
      hProd: 'Produkte & Services', aut: 'Automatisierung', data: 'Datenanalyse', web: 'Websites', soon: 'Bald',
      hCo: 'Unternehmen', home: 'Startseite', about: 'Über uns', rev: 'Kundenstimmen', work: 'Unsere Arbeiten',
      hSup: 'Support & Richtlinien', refund: 'Rückerstattung', terms: 'Bedingungen', privacy: 'Datenschutz', delivery: 'Lieferung',
      hCon: 'Kontakt', pay: 'Zahlungen werden über Partner-Zahlungsdienste abgewickelt.',
      rights: 'Alle Rechte vorbehalten', lang: 'Sprache', top: 'Nach oben', nav: 'Footer-Links', langAria: 'Sprache wählen'
    }
  };
  var foot = d.getElementById('site-footer'); if (!foot) return;
  function apply() {
    var l = d.documentElement.lang; var t = T[l] || T.ar;
    [].forEach.call(foot.querySelectorAll('[data-ft]'), function (e) { var v = t[e.getAttribute('data-ft')]; if (v != null) { if (e.getAttribute('data-ft') === 'addr' && v.indexOf(' - ') > -1) { e.textContent = ''; v.split(' - ').forEach(function (p, i, a) { var q = d.createElement('span'); q.className = 'seg'; q.textContent = p + (i < a.length - 1 ? ' -' : ''); e.appendChild(q); e.appendChild(d.createTextNode(' ')); }); } else e.textContent = v; } });
    [].forEach.call(foot.querySelectorAll('[data-ft-aria]'), function (e) { var v = t[e.getAttribute('data-ft-aria')]; if (v != null) e.setAttribute('aria-label', v); });
    [].forEach.call(foot.querySelectorAll('[data-fl]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-fl') === (T[l] ? l : 'ar')); });
  }
  foot.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-fl]');
    if (b) {
      var src = d.querySelector('#lang-menu [data-lang="' + b.getAttribute('data-fl') + '"]');
      if (src) src.click();
      return;
    }
    if (e.target.closest && e.target.closest('[data-ft-top]')) { w.scrollTo({ top: 0, behavior: w.matchMedia && w.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  });
  var yr = d.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
  apply();
  d.addEventListener('guru-lang-applied', apply);
  if (w.MutationObserver) new w.MutationObserver(apply).observe(d.documentElement, { attributes: true, attributeFilter: ['lang'] });
})(window, document);
