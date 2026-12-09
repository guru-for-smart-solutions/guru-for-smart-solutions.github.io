/* Guru showcase: one big card with five swipeable screens (Mr. Josef, Automation, Data analytics, Websites, Academy).
   - Mount point: <section id="showcase"><div class="wrap" id="sc-mount"></div></section> in index.html.
   - Text is kept here in ar / en / es; direction and language follow the page (<html lang dir>).
   - Prices come from guru-price.js (window.GuruPrice): same EUR prices, same currency picker, same rates.
   - The heavy 3D scenes live in guru-showcase-vis.js and are loaded only when the card is near the screen.
   - The card stays dark in both themes (like a hero tile); the tabs / dots around it follow the theme. */
(function (w, d) {
  'use strict';
  var root = d.getElementById('showcase'), mount = d.getElementById('sc-mount');
  if (!root || !mount) return;

  var N = 6, cur = 0, hold = false, mjPer = 'm', inView = false, hover = false, ct = null, visLoading = false;
  var PAGES = ['mr-josef.html', 'automation.html', 'data-analytics.html', 'websites.html', 'academy.html', 'crm.html'];
  var APP = 'https://mr-josef-for-social-media.vercel.app', WA = 'https://wa.me/201023290481';
  var ICONS = ["<svg viewBox=\"0 0 64 64\" width=\"60\" height=\"60\" aria-hidden=\"true\" style=\"display:block;overflow:visible\"><rect x=\"2\" y=\"2\" width=\"60\" height=\"60\" rx=\"14\" fill=\"#25D366\"/><path d=\"M32 12a19 19 0 0 0-16 29l-3 10 11-3a19 19 0 1 0 8-36z\" fill=\"#fff\"/><path d=\"M25 24c0 8 7 15 15 15l3-4-5-3-3 2c-3-1-5-3-6-6l2-3-3-5z\" fill=\"#25D366\"/></svg>", "<svg viewBox=\"0 0 64 64\" width=\"60\" height=\"60\" aria-hidden=\"true\" style=\"display:block;overflow:visible\"><rect x=\"2\" y=\"2\" width=\"60\" height=\"60\" rx=\"14\" fill=\"#1E9E5A\"/><rect x=\"14\" y=\"14\" width=\"36\" height=\"36\" rx=\"4\" fill=\"#fff\"/><path d=\"M14 26h36M14 38h36M26 14v36\" stroke=\"#1E9E5A\" stroke-width=\"3\"/></svg>", "<svg viewBox=\"0 0 64 64\" width=\"60\" height=\"60\" aria-hidden=\"true\" style=\"display:block;overflow:visible\"><rect x=\"2\" y=\"2\" width=\"60\" height=\"60\" rx=\"14\" fill=\"#fff\"/><rect x=\"11\" y=\"18\" width=\"42\" height=\"28\" rx=\"4\" fill=\"#EA4335\"/><path d=\"M12 20l20 15 20-15\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\"/></svg>", "<svg viewBox=\"0 0 64 64\" width=\"60\" height=\"60\" aria-hidden=\"true\" style=\"display:block;overflow:visible\"><rect x=\"2\" y=\"2\" width=\"60\" height=\"60\" rx=\"14\" fill=\"#fff\"/><path d=\"M2 16a14 14 0 0 1 14-14h32a14 14 0 0 1 14 14v8H2z\" fill=\"#E24B4A\"/><text x=\"32\" y=\"53\" text-anchor=\"middle\" font-family=\"Montserrat,Inter,sans-serif\" font-weight=\"800\" font-size=\"26\" fill=\"#243A8A\">15</text></svg>"];
  var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------------------------------------------------------------- text */
  var DICT = {
    ar: {
      h: '\u0645\u0646\u062a\u062c\u0627\u062a\u0646\u0627 \u0648\u062e\u062f\u0645\u0627\u062a\u0646\u0627',
      tabs: ['Mr. Josef', '\u0627\u0644\u0623\u062a\u0645\u062a\u0629', '\u062a\u062d\u0644\u064a\u0644 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a', '\u0627\u0644\u0645\u0648\u0627\u0642\u0639', '\u0627\u0644\u0623\u0643\u0627\u062f\u064a\u0645\u064a\u0629', 'Guru CRM'],
      more: '\u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0645\u0632\u064a\u062f', prev: '\u0627\u0644\u0633\u0627\u0628\u0642', next: '\u0627\u0644\u062a\u0627\u0644\u064a', price: '\u0627\u0644\u0633\u0639\u0631',
      s: [
        { tag: '\u0623\u062f\u0627\u0629 \u062c\u0627\u0647\u0632\u0629', title: 'Mr. Josef', desc: '\u0645\u0648\u0638\u0641 \u0630\u0643\u064a \u064a\u062c\u062f\u0648\u0644 \u0645\u0646\u0634\u0648\u0631\u0627\u062a\u0643 \u0648\u064a\u0646\u0634\u0631\u0647\u0627 \u062a\u0644\u0642\u0627\u0626\u064a\u064b\u0627 \u0639\u0644\u0649 \u0645\u0646\u0635\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644\u060c \u0641\u064a \u0627\u0644\u0645\u0648\u0627\u0639\u064a\u062f \u0627\u0644\u062a\u064a \u062a\u062d\u062f\u062f\u0647\u0627.', cta: '\u0627\u0628\u062f\u0623 \u0627\u0644\u062a\u062c\u0631\u0628\u0629 \u0627\u0644\u0645\u062c\u0627\u0646\u064a\u0629' },
        { tag: '\u062e\u062f\u0645\u0629 \u062d\u0633\u0628 \u0627\u0644\u0637\u0644\u0628', title: '\u0627\u0644\u0623\u062a\u0645\u062a\u0629', desc: '\u0646\u062d\u0648\u0651\u0644 \u0634\u063a\u0644\u0643 \u0627\u0644\u0645\u062a\u0643\u0631\u0631 \u0625\u0644\u0649 \u0645\u0633\u0627\u0631\u0627\u062a \u062a\u0639\u0645\u0644 \u0648\u062d\u062f\u0647\u0627\u060c \u062f\u0648\u0646 \u062a\u062f\u062e\u0651\u0644 \u0645\u0646\u0643.', cta: '\u062a\u0648\u0627\u0635\u0644 \u0627\u0644\u0622\u0646 \u0645\u0639 \u0623\u062d\u062f \u0645\u0647\u0646\u062f\u0633\u064a \u0627\u0644\u0623\u062a\u0645\u062a\u0629' },
        { tag: '\u062e\u062f\u0645\u0629 \u00b7 \u0646\u0645\u0627\u0630\u062c \u062d\u0642\u064a\u0642\u064a\u0629', title: '\u062a\u062d\u0644\u064a\u0644 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a', desc: '\u0646\u062d\u0648\u0651\u0644 \u0623\u0631\u0642\u0627\u0645 \u0648\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0628\u064a\u0632\u0646\u0633 \u0627\u0644\u062e\u0627\u0635 \u0628\u0643 \u0625\u0644\u0649 \u0644\u0648\u062d\u0627\u062a \u0639\u0631\u0636 \u062a\u0641\u0627\u0639\u0644\u064a\u0629 \u0648\u062a\u0642\u0627\u0631\u064a\u0631 \u0648\u0627\u0636\u062d\u0629 \u0648\u062a\u0641\u0635\u064a\u0644\u064a\u0629 \u0628\u0645\u0627 \u064a\u0646\u0627\u0633\u0628\u0643\u060c \u0644\u062a\u0639\u0631\u0641 \u0625\u062c\u0627\u0628\u0629 \u0623\u064a \u0633\u0624\u0627\u0644 \u064a\u062f\u0648\u0631 \u0641\u064a \u0630\u0647\u0646\u0643 \u0639\u0646 \u0627\u0644\u0628\u064a\u0632\u0646\u0633\u060c \u0648\u062a\u0643\u062a\u0634\u0641 \u0627\u0644\u0641\u0631\u0635 \u0648\u0645\u0648\u0627\u0637\u0646 \u0627\u0644\u062a\u0648\u0641\u064a\u0631 \u0648\u063a\u064a\u0631\u0647\u0627 \u0645\u0646 \u0627\u0644\u0625\u064a\u062c\u0627\u0628\u064a\u0627\u062a.', cta: '\u062a\u0648\u0627\u0635\u0644 \u0627\u0644\u0622\u0646 \u0645\u0639 \u0623\u062d\u062f \u0645\u0647\u0646\u062f\u0633\u064a \u062a\u062d\u0644\u064a\u0644 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a' },
        { tag: '\u062e\u062f\u0645\u0629', title: '\u0645\u0648\u0627\u0642\u0639 \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a\u0629', desc: '\u0625\u0646\u0634\u0627\u0621 \u0645\u0648\u0642\u0639 \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a \u062e\u0627\u0635 \u0628\u0646\u0634\u0627\u0637\u0643\u060c \u064a\u0639\u0631\u0651\u0641 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0628\u0643 \u0648\u0628\u0646\u0634\u0627\u0637\u0643 \u0648\u064a\u0633\u062a\u0642\u0628\u0644 \u0637\u0644\u0628\u0627\u062a\u0647\u0645 \u0648\u064a\u062e\u062f\u0645 \u0643\u0644 \u0623\u0647\u062f\u0627\u0641\u0643. \u064a\u0628\u0646\u064a\u0647 \u0645\u0647\u0646\u062f\u0633\u0648\u0646 \u0645\u062a\u062e\u0635\u0635\u0648\u0646 \u0641\u064a \u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0648\u0627\u0644\u0625\u0646\u0634\u0627\u0621\u060c \u0645\u0639 \u062f\u0639\u0645 \u0641\u0646\u064a \u0628\u0639\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645.', cta: '\u0627\u0637\u0644\u0628 \u0645\u0648\u0642\u0639\u0643 \u0627\u0644\u0622\u0646' },
        { tag: '\u0645\u062c\u0627\u0646\u064a\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644', title: 'Guru Academy', desc: '\u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a \u062a\u0639\u0644\u064a\u0645\u064a\u0629 \u0645\u062c\u0627\u0646\u064a\u0629 \u0641\u064a \u0645\u062c\u0627\u0644\u0627\u062a \u0648\u0645\u0648\u0627\u0636\u064a\u0639 \u0645\u062e\u062a\u0644\u0641\u0629.', cta: '\u0627\u0628\u062f\u0623 \u0627\u0644\u0622\u0646' },
        { tag: '\u062a\u062d\u062a \u0627\u0644\u062a\u062d\u062f\u064a\u062b', title: 'Guru CRM', desc: '\u0639\u0645\u0644\u0627\u0624\u0643 \u0648\u0635\u0641\u0642\u0627\u062a\u0643 \u0648\u0645\u062d\u0627\u062f\u062b\u0627\u062a\u0643 \u0641\u064a \u0644\u0648\u062d\u0629 \u0648\u0627\u062d\u062f\u0629 \u0648\u0627\u0636\u062d\u0629.', cta: '\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627' }
      ],
      fT: '\u0627\u0644\u062a\u062c\u0631\u0628\u0629 \u0627\u0644\u0645\u062c\u0627\u0646\u064a\u0629', fV: '\u0645\u062a\u0627\u062d\u0629 \u0627\u0644\u0622\u0646', fF: '\u0627\u0644\u0648\u0638\u064a\u0641\u0629', fFV: '\u062c\u062f\u0648\u0644\u0629 \u0648\u0646\u0634\u0631 \u062a\u0644\u0642\u0627\u0626\u064a',
      exh: '\u0623\u0645\u062b\u0644\u0629 \u0623\u0641\u0643\u0627\u0631 \u0623\u062a\u0645\u062a\u0629', exs: '(\u0639\u0644\u0649 \u0633\u0628\u064a\u0644 \u0627\u0644\u062a\u0648\u0636\u064a\u062d \u0648\u0644\u064a\u0633 \u0627\u0644\u062d\u0635\u0631)',
      ex: ['\u0631\u062f \u062a\u0644\u0642\u0627\u0626\u064a \u0639\u0644\u0649 \u0639\u0645\u0644\u0627\u0621 \u0648\u0627\u062a\u0633\u0627\u0628 \u0623\u0648 \u062a\u0644\u064a\u062c\u0631\u0627\u0645 \u0623\u0648 \u0623\u064a\u0651\u064b\u0627 \u0643\u0627\u0646', '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0641\u064a \u062c\u062f\u0648\u0644 \u0641\u0648\u0631\u064b\u0627', '\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0641\u0648\u0627\u062a\u064a\u0631 \u0648\u0627\u0644\u062a\u0642\u0627\u0631\u064a\u0631 \u0641\u064a \u0645\u0648\u0639\u062f\u0647\u0627', '\u062a\u0646\u0628\u064a\u0647 \u0641\u0648\u0631\u064a \u0644\u0643 \u0639\u0646\u062f \u0623\u064a \u0637\u0644\u0628'],
      note: '\u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0623\u062d\u062f \u0645\u0647\u0646\u062f\u0633\u064a\u0646\u0627\u060c \u0648\u0623\u062e\u0628\u0631\u0647 \u0628\u0627\u0644\u062a\u062d\u062f\u064a\u0627\u062a \u0627\u0644\u064a\u0648\u0645\u064a\u0629 \u0627\u0644\u062a\u064a \u062a\u0648\u0627\u062c\u0647\u0643 \u0641\u064a \u0639\u0645\u0644\u0643\u060c \u0648\u0633\u064a\u0633\u0627\u0639\u062f\u0643 \u0639\u0644\u0649 \u0627\u0643\u062a\u0634\u0627\u0641 \u0643\u064a\u0641 \u064a\u0645\u0643\u0646 \u0644\u0644\u0623\u062a\u0645\u062a\u0629 \u0627\u0644\u062a\u063a\u0644\u0628 \u0639\u0644\u064a\u0647\u0627 \u0648\u062a\u0633\u0647\u064a\u0644 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0631\u0648\u062a\u064a\u0646\u064a\u0629.',
      autoP: '\u064a\u064f\u062d\u062f\u0651\u064e\u062f \u0628\u0639\u062f \u062f\u0631\u0627\u0633\u0629 \u0646\u0637\u0627\u0642 \u0627\u0644\u0639\u0645\u0644',
      offer: '\u0627\u0644\u0628\u0627\u0642\u0627\u062a \u0628\u0633\u0639\u0631 \u0627\u0644\u0639\u0631\u0636',
      pk: { data: ['\u0623\u0633\u0627\u0633\u064a', '\u0645\u062a\u0648\u0633\u0637', '\u0645\u062a\u0642\u062f\u0645'], web: ['\u0635\u0641\u062d\u0629 \u0647\u0628\u0648\u0637', '\u0645\u0648\u0642\u0639 \u0623\u0639\u0645\u0627\u0644', '\u0645\u0648\u0642\u0639 \u0645\u062a\u0642\u062f\u0645'] },
      crm: { exh: '\u0645\u0627 \u0646\u0639\u0645\u0644 \u0639\u0644\u064a\u0647', items: ['\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0645\u0639 \u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0648\u0645\u0647\u0627\u0645', '\u0644\u0648\u062d\u0629 \u0635\u0641\u0642\u0627\u062a \u062a\u062a\u0627\u0628\u0639 \u0643\u0644 \u0645\u0631\u062d\u0644\u0629', '\u0635\u0646\u062f\u0648\u0642 \u0645\u0648\u062d\u0651\u062f \u0644\u0644\u0645\u062d\u0627\u062f\u062b\u0627\u062a', '\u0644\u0648\u062d\u0629 \u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u0636\u062d\u0629'], st: '\u0627\u0644\u062d\u0627\u0644\u0629', sv: '\u062a\u062d\u062a \u0627\u0644\u062a\u062d\u062f\u064a\u062b \u062d\u0627\u0644\u064a\u064b\u0627' },
      fr: '\u0645\u062c\u0627\u0646\u064a\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644', frS: '\u0628\u062f\u0648\u0646 \u0627\u0634\u062a\u0631\u0627\u0643 \u00b7 \u0628\u062f\u0648\u0646 \u0623\u064a \u0631\u0633\u0648\u0645'
    },
    en: {
      h: 'Our products and services',
      tabs: ['Mr. Josef', 'Automation', 'Data Analytics', 'Websites', 'Academy', 'Guru CRM'],
      more: 'Learn more', prev: 'Previous', next: 'Next', price: 'Price',
      s: [
        { tag: 'Ready-made tool', title: 'Mr. Josef', desc: 'A smart assistant that schedules your posts and publishes them automatically on social media, at the times you choose.', cta: 'Start the free trial' },
        { tag: 'Custom service', title: 'Automation', desc: 'We turn your repetitive work into flows that run on their own, with no effort from you.', cta: 'Talk now to one of our automation engineers' },
        { tag: 'Service \u00b7 real samples', title: 'Data Analytics', desc: 'We turn your business numbers and data into interactive dashboards and clear, detailed reports tailored to you, so you can answer any question about your business and uncover opportunities, savings and other wins.', cta: 'Talk now to one of our data analytics engineers' },
        { tag: 'Service', title: 'Websites', desc: 'A website for your business that introduces you to customers, receives their requests and serves all your goals. Built by engineers who specialize in design and development, with technical support after delivery.', cta: 'Order your website now' },
        { tag: '100% free', title: 'Guru Academy', desc: 'Free educational videos across different fields and topics.', cta: 'Start now' },
        { tag: 'Under update', title: 'Guru CRM', desc: 'Your customers, deals and conversations in one clear dashboard.', cta: 'Contact us' }
      ],
      fT: 'Free trial', fV: 'Available now', fF: 'Function', fFV: 'Scheduling & auto-publishing',
      exh: 'Automation ideas', exs: '(examples only, not a complete list)',
      ex: ['Auto-reply to customers on WhatsApp, Telegram or any other app', 'Log orders in a spreadsheet instantly', 'Send invoices and reports on time', 'Instant alert to you on every order'],
      note: 'Talk to one of our engineers and tell him about the daily challenges you face at work. He will help you discover how automation can overcome them and simplify your routine tasks.',
      autoP: 'Set after reviewing the scope of work',
      offer: 'Packages at offer price',
      pk: { data: ['Basic', 'Standard', 'Advanced'], web: ['Landing page', 'Business site', 'Advanced site'] },
      crm: { exh: 'What we are building', items: ['Customer records with notes and tasks', 'A deals board that tracks every stage', 'One inbox for all conversations', 'A clear dashboard of the numbers'], st: 'Status', sv: 'Currently under update' },
      fr: 'Completely free', frS: 'No subscription \u00b7 no fees'
    },
    es: {
      h: 'Nuestros productos y servicios',
      tabs: ['Mr. Josef', 'Automatizaci\u00f3n', 'An\u00e1lisis de datos', 'Sitios web', 'Academia', 'Guru CRM'],
      more: 'Saber m\u00e1s', prev: 'Anterior', next: 'Siguiente', price: 'Precio',
      s: [
        { tag: 'Herramienta lista', title: 'Mr. Josef', desc: 'Un asistente inteligente que programa tus publicaciones y las publica autom\u00e1ticamente en tus redes sociales, en los horarios que elijas.', cta: 'Empezar la prueba gratuita' },
        { tag: 'Servicio a medida', title: 'Automatizaci\u00f3n', desc: 'Convertimos tu trabajo repetitivo en flujos que funcionan solos, sin que tengas que intervenir.', cta: 'Habla ahora con uno de nuestros ingenieros de automatizaci\u00f3n' },
        { tag: 'Servicio \u00b7 ejemplos reales', title: 'An\u00e1lisis de datos', desc: 'Convertimos las cifras y los datos de tu negocio en paneles interactivos e informes claros y detallados a tu medida, para que respondas cualquier pregunta sobre tu negocio y descubras oportunidades, ahorros y otras ventajas.', cta: 'Habla ahora con uno de nuestros ingenieros de an\u00e1lisis de datos' },
        { tag: 'Servicio', title: 'Sitios web', desc: 'Un sitio web para tu actividad que te presenta ante los clientes, recibe sus pedidos y sirve a todos tus objetivos. Lo construyen ingenieros especializados en dise\u00f1o y desarrollo, con soporte t\u00e9cnico tras la entrega.', cta: 'Pide tu sitio web ahora' },
        { tag: 'Totalmente gratis', title: 'Guru Academy', desc: 'Videos educativos gratuitos en distintos campos y temas.', cta: 'Empezar ahora' },
        { tag: 'En actualizaci\u00f3n', title: 'Guru CRM', desc: 'Tus clientes, oportunidades y conversaciones en un solo panel claro.', cta: 'Cont\u00e1ctanos' }
      ],
      fT: 'Prueba gratuita', fV: 'Disponible ahora', fF: 'Funci\u00f3n', fFV: 'Programaci\u00f3n y publicaci\u00f3n autom\u00e1tica',
      exh: 'Ideas de automatizaci\u00f3n', exs: '(a modo de ejemplo, no limitativo)',
      ex: ['Respuesta autom\u00e1tica a clientes por WhatsApp, Telegram o cualquier otra app', 'Registrar los pedidos al instante en una hoja de c\u00e1lculo', 'Enviar facturas e informes a tiempo', 'Aviso inmediato para ti en cada pedido'],
      note: 'Habla con uno de nuestros ingenieros y cu\u00e9ntale los desaf\u00edos diarios de tu trabajo. Te ayudar\u00e1 a descubrir c\u00f3mo la automatizaci\u00f3n puede resolverlos y simplificar las tareas rutinarias.',
      autoP: 'Se define tras estudiar el alcance del trabajo',
      offer: 'Paquetes a precio de oferta',
      pk: { data: ['B\u00e1sico', 'Medio', 'Avanzado'], web: ['P\u00e1gina de aterrizaje', 'Sitio de negocio', 'Sitio avanzado'] },
      crm: { exh: 'En qu\u00e9 trabajamos', items: ['Fichas de clientes con notas y tareas', 'Un tablero de oportunidades que sigue cada etapa', 'Una bandeja \u00fanica para todas las conversaciones', 'Un panel claro con las cifras'], st: 'Estado', sv: 'Actualmente en actualizaci\u00f3n' },
      fr: 'Totalmente gratis', frS: 'Sin suscripci\u00f3n \u00b7 sin cargos'
    },
    de: {
      h: 'Unsere Produkte und Services',
      tabs: ['Mr. Josef', 'Automatisierung', 'Datenanalyse', 'Websites', 'Akademie', 'Guru CRM'],
      more: 'Mehr erfahren', prev: 'Zur\u00fcck', next: 'Weiter', price: 'Preis',
      s: [
        { tag: 'Fertiges Tool', title: 'Mr. Josef', desc: 'Ein smarter Assistent, der Ihre Beitr\u00e4ge plant und zu den von Ihnen gew\u00e4hlten Zeiten automatisch in den sozialen Medien ver\u00f6ffentlicht.', cta: 'Kostenlos testen' },
        { tag: 'Individueller Service', title: 'Automatisierung', desc: 'Wir verwandeln Ihre sich wiederholende Arbeit in Abl\u00e4ufe, die von allein laufen, ganz ohne Ihr Zutun.', cta: 'Jetzt mit einem unserer Automatisierungs-Ingenieure sprechen' },
        { tag: 'Service \u00b7 echte Beispiele', title: 'Datenanalyse', desc: 'Wir verwandeln die Zahlen und Daten Ihres Unternehmens in interaktive Dashboards und klare, detaillierte Berichte nach Ma\u00df, damit Sie jede Frage zu Ihrem Gesch\u00e4ft beantworten und Chancen entdecken k\u00f6nnen.', cta: 'Jetzt mit einem unserer Datenanalyse-Ingenieure sprechen' },
        { tag: 'Service', title: 'Websites', desc: 'Eine Website f\u00fcr Ihr Gesch\u00e4ft, die Sie Kunden vorstellt, deren Anfragen entgegennimmt und alle Ihre Ziele unterst\u00fctzt. Gebaut von Ingenieuren f\u00fcr Design und Entwicklung, mit technischem Support nach der \u00dcbergabe.', cta: 'Jetzt Ihre Website anfragen' },
        { tag: 'V\u00f6llig kostenlos', title: 'Guru Academy', desc: 'Kostenlose Lernvideos zu verschiedenen Bereichen und Themen.', cta: 'Jetzt starten' },
        { tag: 'In \u00dcberarbeitung', title: 'Guru CRM', desc: 'Ihre Kunden, Deals und Gespr\u00e4che in einem \u00fcbersichtlichen Dashboard.', cta: 'Kontakt aufnehmen' }
      ],
      fT: 'Kostenlose Testphase', fV: 'Jetzt verf\u00fcgbar', fF: 'Funktion', fFV: 'Planung und automatisches Ver\u00f6ffentlichen',
      exh: 'Automatisierungsideen', exs: '(nur Beispiele, keine vollst\u00e4ndige Liste)',
      ex: ['Automatische Antworten an Kunden auf WhatsApp, Telegram oder anderen Apps', 'Bestellungen sofort in einer Tabelle erfassen', 'Rechnungen und Berichte p\u00fcnktlich versenden', 'Sofortige Benachrichtigung bei jeder Bestellung'],
      note: 'Sprechen Sie mit einem unserer Ingenieure und schildern Sie ihm die t\u00e4glichen Herausforderungen in Ihrer Arbeit. Er hilft Ihnen zu entdecken, wie Automatisierung sie l\u00f6sen und Ihre Routineaufgaben vereinfachen kann.',
      autoP: 'Wird nach Pr\u00fcfung des Arbeitsumfangs festgelegt',
      offer: 'Pakete zum Angebotspreis',
      pk: { data: ['Basis', 'Standard', 'Erweitert'], web: ['Landingpage', 'Business-Website', 'Erweiterte Website'] },
      crm: { exh: 'Woran wir arbeiten', items: ['Kundenakten mit Notizen und Aufgaben', 'Ein Deal-Board, das jede Phase verfolgt', 'Ein gemeinsamer Posteingang f\u00fcr alle Gespr\u00e4che', 'Ein \u00fcbersichtliches Dashboard mit den Zahlen'], st: 'Status', sv: 'Derzeit in \u00dcberarbeitung' },
      fr: 'V\u00f6llig kostenlos', frS: 'Kein Abo \u00b7 keine Geb\u00fchren'
    }
  };

  /* ---------------------------------------------------------------- helpers */
  function lang() { var l = d.documentElement.lang; return DICT[l] ? l : 'ar'; }
  function D() { return DICT[lang()]; }
  function isRtl() { var x = d.documentElement.dir; return x ? x === 'rtl' : lang() === 'ar'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function GP() { return w.GuruPrice || null; }
  function GT() { var g = GP(); return g ? g.txt() : null; }
  function amt(eur) { var g = GP(); return g ? g.amt(eur) : String(eur); }
  function unitH() { var g = GP(); return g ? g.unit() : 'EUR'; }
  function curCode() { var g = GP(); return g ? g.cur() : 'EUR'; }
  function prices() { var g = GP(); return g ? g.prices : { mj: { m: 12, y: 104 }, data: [{ p: 250, o: 300 }, { p: 710, o: 850 }, { p: 1700, o: 1880 }], web: [{ p: 350, o: 450 }, { p: 830, o: 950 }, { p: 2150, o: 2330 }] }; }

  var A = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var COIN = '<svg ' + A + ' width="16" height="16"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.6 5.3 3.6 8.5s-1.2 6-3.6 8.5c-2.4-2.5-3.6-5.3-3.6-8.5s1.2-6 3.6-8.5z"/></svg>';
  var MORE_ARR = '<svg class="sc-marr" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CHEV = '<svg ' + A + ' width="14" height="14"><path d="M6 9l6 6 6-6"/></svg>';

  function curBtn(id) {
    var t = GT(), c = curCode();
    return '<button type="button" class="sc-cur" data-gp-open data-gp-id="' + id + '" aria-haspopup="dialog" aria-expanded="false" aria-label="' + esc((t ? t.cur : 'Currency') + ': ' + c) + '">' +
      COIN + '<span dir="ltr">' + c + '</span>' + CHEV + '</button>';
  }
  /* ---------------------------------------------------------------- panels */
  function panel(i, facts, price, extra) {
    var s = D().s[i], cls = 'sc-info' + (i < 4 || i === 5 ? ' sc-tight' : '') + (i === 1 ? ' sc-t2' : '');
    var href, attr = '';
    if (i === 0) { href = APP + '/' + lang(); attr = ' target="_blank" rel="noopener"'; }
    else if (i === 4) { href = PAGES[4]; }
    else { href = WA; attr = ' data-contact-open'; }
    return '<div class="' + cls + '"><span class="sc-tag">' + esc(s.tag) + '</span><h2>' + esc(s.title) + '</h2>' +
      '<p class="sc-d' + (i === 2 || i === 3 ? ' sc-long' : '') + '">' + esc(s.desc) + '</p>' +
      (facts ? '<div class="sc-facts">' + facts + '</div>' : '') + (price || '') +
      '<div class="sc-actions"><a class="sc-cta" href="' + esc(href) + '"' + attr + '>' + esc(s.cta) + '</a>' +
      '<a class="sc-more" href="' + PAGES[i] + '">' + esc(D().more) + MORE_ARR + '</a></div></div>';
  }

  function josefPrice() {
    var t = GT() || { mjM: 'Monthly', mjY: 'Yearly', mjSave: 'Save {p}%', mjEq: 'equals {x} per month', perM: '/ month', perY: '/ year', pol: 'Refund policy', mjAria: 'Billing period' };
    var g = GP(), y = mjPer === 'y', mj = prices().mj, eur = y ? mj.y : mj.m;
    var pct = g ? g.pct() : Math.round((1 - mj.y / (mj.m * 12)) * 100);
    var sub = y ? '<p class="sc-sub">' + esc(t.mjEq).replace('{x}', g ? g.money(mj.y / 12) : String(mj.y / 12)) + '</p>' : '<p class="sc-sub"></p>';
    return '<div class="sc-pbx"><div class="sc-seg" role="group" aria-label="' + esc(t.mjAria) + '">' +
      '<button type="button" data-sc-per="m" class="' + (y ? '' : 'sc-on') + '" aria-pressed="' + (!y) + '">' + esc(t.mjM) + '</button>' +
      '<button type="button" data-sc-per="y" class="' + (y ? 'sc-on' : '') + '" aria-pressed="' + y + '">' + esc(t.mjY) + '<em>' + esc(t.mjSave.replace('{p}', pct)) + '</em></button></div>' +
      '<div class="sc-pline"><div class="sc-pp"><span class="sc-amt"><bdi dir="ltr">' + amt(eur) + '</bdi></span><span class="sc-unit">' + unitH() + '</span><span class="sc-per">' + esc(y ? t.perY : t.perM) + '</span></div>' + curBtn('sc-mj') + '</div>' +
      sub + '<a class="sc-pol" href="policies.html#refund">' + esc(t.pol) + '</a></div>';
  }

  function pkgs(kind) {
    var list = prices()[kind], names = D().pk[kind], c = '';
    for (var k = 0; k < list.length; k++) {
      var p = amt(list[k].p);
      c += '<div class="sc-pkc"><span class="sc-pkn">' + esc(names[k]) + '</span><del class="sc-pko"><bdi dir="ltr">' + amt(list[k].o) + '</bdi></del>' +
        '<span class="sc-pkw' + (p.length > 7 ? ' sm' : '') + '"><bdi dir="ltr">' + p + '</bdi><small>' + unitH() + '</small></span></div>';
    }
    return '<div class="sc-pbx"><div class="sc-pkh"><span class="sc-from">' + esc(D().offer) + '</span>' + curBtn('sc-' + kind) + '</div><div class="sc-pk3">' + c + '</div></div>';
  }

  function infoHtml(i) {
    var t = D();
    if (i === 0) {
      return panel(0, '<div><span class="sc-l">' + esc(t.fT) + '</span><span class="sc-avail"><i></i>' + esc(t.fV) + '</span></div>' +
        '<div><span class="sc-l">' + esc(t.fF) + '</span><b>' + esc(t.fFV) + '</b></div>', josefPrice());
    }
    if (i === 1) {
      var ex = '';
      for (var k = 0; k < 4; k++) ex += '<div>' + ICONS[k] + '<span>' + esc(t.ex[k]) + '</span></div>';
      return panel(1, '', '<div class="sc-pbx" style="border:0;padding:0"><span class="sc-exh">' + esc(t.exh) + '<span class="sc-exs">' + esc(t.exs) + '</span></span><div class="sc-ex">' + ex + '</div></div>' +
        '<p class="sc-exn">' + esc(t.note) + '</p>' +
        '<div class="sc-pbx sc-pr" style="padding-top:8px"><span class="sc-from">' + esc(t.price) + '</span><b style="font-size:18px;color:#fff">' + esc(t.autoP) + '</b></div>');
    }
    if (i === 2) return panel(2, '', pkgs('data'));
    if (i === 3) return panel(3, '', pkgs('web'));
    if (i === 5) {
      var cx = '';
      for (var q = 0; q < 4; q++) cx += '<div><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + CRMI[q] + '</svg><span>' + esc(t.crm.items[q]) + '</span></div>';
      return panel(5, '', '<div class="sc-pbx" style="border:0;padding:0"><span class="sc-exh">' + esc(t.crm.exh) + '</span><div class="sc-ex">' + cx + '</div></div>' +
        '<div class="sc-pbx sc-pr" style="padding-top:8px"><span class="sc-from">' + esc(t.crm.st) + '</span><b style="font-size:18px;color:#fff">' + esc(t.crm.sv) + '</b></div>');
    }
    return panel(4, '', '<div class="sc-pbx" style="border:0;padding:0"><span class="sc-from">' + esc(t.price) + '</span><div class="sc-fr2"><div class="sc-fr2-in"><div class="sc-fr2-num"><b class="sc-cnt">100</b><em>%</em></div>' +
      '<div class="sc-fr2-tx"><strong>' + esc(t.fr) + '</strong><small>' + esc(t.frS) + '</small></div>' +
      '<i class="sc-fr2-sp sc-s1"></i><i class="sc-fr2-sp sc-s2"></i><i class="sc-fr2-sp sc-s3"></i><i class="sc-fr2-sp sc-s4"></i></div></div></div>');
  }

  /* ---------------------------------------------------------------- skeleton */
  var IC = [
    '<path d="M21 4 3 11l7 2.5L12.5 21 21 4z"/><path d="M10 13.5 21 4"/>',                                   /* Mr. Josef: scheduled posts (paper plane) */
    '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',                                                             /* automation: bolt */
    '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',                                                          /* data: bars */
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/>', /* websites: globe */
    '<path d="m2 9 10-5 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5M22 9v6"/>',           /* academy: cap */
    '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c.6-3.6 3.2-5.6 6.5-5.6s5.9 2 6.5 5.6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.8M18 14.6c2 .7 3.2 2.5 3.6 5.4"/>' /* crm: people */
  ];
  var CRMI = [
    '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c.6-3.6 3.2-5.6 6.5-5.6s5.9 2 6.5 5.6"/><path d="M17 6v6M14 9h6"/>',
    '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="13" rx="1.5"/>',
    '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
    '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  ];
  function ic(i) { return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[i] + '</svg>'; }
  var PA = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
  var NA = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
  var stage, box, card, slides = [], dk = [], hEl, pBtn, nBtn, dock;

  function build() {
    var t = D(), sl = '', dt = '', i;
    for (i = 0; i < N; i++) {
      sl += '<section class="sc-slide' + (i === 0 ? ' sc-on' : '') + '" data-i="' + i + '" role="group" aria-roledescription="slide" aria-label="' + esc(t.tabs[i]) + '">' + infoHtml(i) + '<div class="sc-visw" data-visw="' + i + '"></div></section>';
      dt += '<button type="button" role="tab" class="sc-dk' + (i === 0 ? ' on' : '') + '" aria-selected="' + (i === 0) + '" aria-label="' + esc(t.tabs[i]) + '">' + ic(i) + '<span>' + esc(t.tabs[i]) + '</span></button>';
    }
    mount.innerHTML = '<h2 class="sc-sr" id="sc-h">' + esc(t.h) + '</h2>' +
      '<div class="sc-stage"><div class="sc-box"><div class="sc-card" aria-roledescription="carousel" aria-labelledby="sc-h">' + sl +
      '<div class="sc-hud"><button type="button" class="sc-hb sc-p" aria-label="' + esc(t.prev) + '">' + PA + '</button>' +
      '<div class="sc-dock" role="tablist" aria-labelledby="sc-h">' + dt + '</div>' +
      '<button type="button" class="sc-hb sc-n" aria-label="' + esc(t.next) + '">' + NA + '</button></div></div></div></div>';
    hEl = mount.querySelector('#sc-h'); stage = mount.querySelector('.sc-stage');
    box = mount.querySelector('.sc-box'); card = mount.querySelector('.sc-card'); dock = mount.querySelector('.sc-dock');
    slides = [].slice.call(mount.querySelectorAll('.sc-slide'));
    dk = [].slice.call(dock.children);
    pBtn = mount.querySelector('.sc-p'); nBtn = mount.querySelector('.sc-n');
  }

  /* only text changes with language / currency, so the 3D scenes are never rebuilt */
  function renderText() {
    var t = D();
    hEl.textContent = t.h;
    for (var i = 0; i < N; i++) {
      dk[i].setAttribute('aria-label', t.tabs[i]); dk[i].lastChild.textContent = t.tabs[i]; slides[i].setAttribute('aria-label', t.tabs[i]);
      var old = slides[i].querySelector('.sc-info'), tmp = d.createElement('div');
      tmp.innerHTML = infoHtml(i);
      slides[i].replaceChild(tmp.firstChild, old);
    }
    pBtn.setAttribute('aria-label', t.prev); nBtn.setAttribute('aria-label', t.next);
    place(); count();
  }

  /* ---------------------------------------------------------------- slides */
  function place() {
    var sgn = isRtl() ? -1 : 1, k;
    for (k = 0; k < N; k++) {
      var s = slides[k], on = k === cur;
      s.classList.toggle('sc-on', on);
      s.style.transform = 'translateX(' + (sgn * (k - cur) * 100) + '%)';
      if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
      dk[k].classList.toggle('on', on); dk[k].setAttribute('aria-selected', on);
    }
  }
  /* the thin line inside the active tab is the autoplay timer: when it finishes, the next screen comes */
  function arm() {
    card.classList.remove('sc-auto'); void card.offsetWidth;
    if (!hold && !reduce) card.classList.add('sc-auto');
  }
  function show(i) { cur = (i + N) % N; place(); arm(); fillVis(cur); count(); w.setTimeout(function () { fillVis((cur + 1) % N); }, 700); fit(); }
  function user(i) { hold = true; show(i); }
  function count() {
    var el = mount.querySelector('.sc-cnt'); if (!el) return;
    w.clearInterval(ct);
    if (cur !== 4 || reduce) { el.textContent = '100'; return; }
    var n = 0; el.textContent = '0';
    ct = w.setInterval(function () { n += 5; if (n >= 100) { n = 100; w.clearInterval(ct); } el.textContent = n; }, 45);
  }

  /* ---------------------------------------------------------------- 3D scenes (lazy) */
  function fillVis(i) {
    var v = w.GURU_SHOWCASE_VIS; if (!v) return;
    var slot = slides[i] && slides[i].querySelector('.sc-visw');
    if (!slot || slot.getAttribute('data-f')) return;
    slot.innerHTML = v[i]; slot.setAttribute('data-f', '1'); fit();
  }
  function loadVis() {
    if (w.GURU_SHOWCASE_VIS) { fillVis(cur); return; }
    if (visLoading) return; visLoading = true;
    var sc = d.createElement('script'); sc.async = true; sc.src = 'assets/showcase/guru-showcase-vis.js?v=4';
    sc.onload = function () { fillVis(cur); var sd = w.navigator && w.navigator.connection && w.navigator.connection.saveData; if (!sd) w.setTimeout(function () { fillVis((cur + 1) % N); }, w.innerWidth <= 940 ? 7000 : 900); };
    sc.onerror = function () { visLoading = false; };
    d.head.appendChild(sc);
  }

  /* ---------------------------------------------------------------- layout */
  function fit() {
    var hw = mount.clientWidth; if (!hw) return;
    var m = hw <= 940; root.classList.toggle('sc-m', m);
    var vs = card.querySelectorAll('.sc-vis'), s, k;
    if (m) {
      stage.style.height = ''; box.style.transform = '';
      s = card.clientWidth / 700;
      for (k = 0; k < vs.length; k++) { vs[k].style.setProperty('--s', s); vs[k].style.setProperty('--vh', (700 * s * (vs[k].querySelector('.sc-mj') ? 0.84 : 0.94)) + 'px'); }
    } else {
      s = Math.min(1, hw / 1280);
      box.style.transform = 'scale(' + s + ')'; stage.style.height = (630 * s) + 'px';
    }
  }

  /* ---------------------------------------------------------------- input: click, keys, swipe, trackpad */
  var ratio = 0;           /* how much of the card is on screen (0..1) */
  function typing(t) { return t && t.closest && t.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"],[role="listbox"],[role="menu"],[role="dialog"],.cx-modal,.gp-pop'); }
  function bind() {
    mount.addEventListener('click', function (e) {
      var tg = e.target, b;
      if ((b = tg.closest('.sc-dk'))) { user(dk.indexOf(b)); return; }
      if (tg.closest('.sc-p')) { user(cur - 1); return; }
      if (tg.closest('.sc-n')) { user(cur + 1); return; }
      if ((b = tg.closest('[data-sc-per]'))) {
        mjPer = b.getAttribute('data-sc-per');
        var o = slides[0].querySelector('.sc-info'), tmp = d.createElement('div'); tmp.innerHTML = infoHtml(0);
        slides[0].replaceChild(tmp.firstChild, o);
        var nb = slides[0].querySelector('[data-sc-per="' + mjPer + '"]'); if (nb) nb.focus({ preventScroll: true });
      }
    });
    /* left / right arrow keys work by themselves while the card is on screen (no click needed) */
    d.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (ratio < 0.4 || typing(e.target) || d.querySelector('.cx-modal,.gp-pop:not([hidden])')) return;
      user(cur + ((e.key === 'ArrowLeft') === isRtl() ? 1 : -1)); e.preventDefault();
    });
    /* touch / mouse drag */
    var sx = null, sy = null;
    card.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    card.addEventListener('pointercancel', function () { sx = null; });
    card.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      user(cur + ((dx > 0) === isRtl() ? 1 : -1));
    });
    /* laptop trackpad: two fingers sliding sideways. One gesture = one step; the inertia tail is ignored. */
    var acc = 0, wLock = false, wIdle = 0;
    card.addEventListener('wheel', function (e) {
      var ax = Math.abs(e.deltaX), ay = Math.abs(e.deltaY);
      if (ax < 2 || ax < ay * 1.2) return;        /* vertical scrolling stays normal */
      e.preventDefault();                          /* no accidental browser back / forward */
      w.clearTimeout(wIdle); wIdle = w.setTimeout(function () { acc = 0; wLock = false; }, 170);
      if (wLock) return;
      acc += e.deltaX;
      if (Math.abs(acc) > 48) { wLock = true; user(cur + ((acc < 0) === isRtl() ? 1 : -1)); acc = 0; }
    }, { passive: false });
    root.addEventListener('mouseenter', function () { hover = true; });
    root.addEventListener('mouseleave', function () { hover = false; });
    dock.addEventListener('animationend', function (e) { if (/prog$/.test(e.animationName) && !hold) show(cur + 1); });
  }

  /* ---------------------------------------------------------------- start */
  build(); place(); bind(); fit(); count(); arm();

  if (w.IntersectionObserver) {
    new w.IntersectionObserver(function (es) { if (es[0].isIntersecting) loadVis(); }, { rootMargin: '500px 0px 500px 0px' }).observe(root);
    var steps = []; for (var q = 0; q <= 20; q++) steps.push(q / 20);
    new w.IntersectionObserver(function (es) { ratio = es[0].intersectionRatio; inView = es[0].isIntersecting; root.classList.toggle('sc-idle', !inView || d.hidden); }, { threshold: steps }).observe(card);
  } else { inView = true; ratio = 1; loadVis(); }
  d.addEventListener('visibilitychange', function () { root.classList.toggle('sc-idle', d.hidden || !inView); });

  if (w.ResizeObserver) new w.ResizeObserver(fit).observe(mount); else w.addEventListener('resize', fit);
  d.addEventListener('guru-lang-applied', renderText);
  d.addEventListener('guru-price-render', function () { if (card) renderText(); });
  if (w.MutationObserver) new w.MutationObserver(function () { renderText(); fit(); }).observe(d.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
})(window, document);
