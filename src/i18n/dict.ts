export type Lang = 'en' | 'es';

const en = {
  meta: {
    title: 'Morning Glory | Juice Bar, Smoothies & Breakfast in Reno, NV',
    description:
      'Family-owned juice bar and breakfast café in downtown Reno. Raw juices, smoothies, açaí bowls, avocado toast and bagel sandwiches at 800 W 2nd St, open every day 8 AM to 3 PM.',
    h1: 'Morning Glory, a family-owned juice bar and breakfast café in Reno, Nevada',
  },
  nav: { home: 'Home', story: 'Our story', menu: 'Menu', events: 'Events', gallery: 'Gallery', visit: 'Visit us', order: 'Order online', open: 'Open menu', close: 'Close menu', skip: 'Skip to the menu', main: 'Main', other: 'Español' },
  hero: { label: 'Featured on the menu', order: 'Order now', explore: 'Explore the menu', prev: 'Previous item', next: 'Next item', pause: 'Pause slideshow', play: 'Play slideshow', show: 'Show' },
  intro: {
    slogan: 'Fresh mornings. Beautiful beginnings.',
    body: 'Morning Glory is a family juice bar and breakfast café on West 2nd Street, a few blocks from the Truckee River. We press raw juice, blend smoothies, and make bowls, toast and bagel sandwiches every day of the week.',
    openNow: 'Open now, until {t}', opens: 'Closed now, opens {d} at {t}', today: 'today', tomorrow: 'tomorrow', daily: 'Every day, 8 AM to 3 PM',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  inside: { title: 'What goes in', body: 'Scroll, and watch each one come together.', order: 'Order' },
  fav: { title: 'Customer favorites', body: 'Popular picks from our DoorDash menu.', prev: 'Scroll favorites back', next: 'Scroll favorites forward', order: 'Order', details: 'Details' },
  menu: {
    title: 'The menu', all: 'Everything', search: 'Search by name or ingredient', clear: 'Clear search', filter: 'Menu categories',
    count: '{n} items', count1: '1 item', none: 'Nothing on the menu matches “{q}”.', noneHelp: 'Try an ingredient, like mango or avocado.', showAll: 'Show the whole menu',
    favorite: 'Favorite', soldOut: 'Sold out today', order: 'Order on DoorDash', closeItem: 'Close', view: 'View {n}',
    illustrated: 'Ingredients shown, not the finished item.',
    raw: 'Our raw juices are not pasteurized. Unpasteurized juice may contain harmful bacteria that can cause serious illness in children, the elderly and people with weakened immune systems.',
    prices: 'These are our DoorDash prices. In-store prices and sizes may differ. If you have an allergy, please call before you order.',
    addTo: 'Add to any order',
  },
  story: {
    title: 'It started at home, with a mother and her kids',
    p1: 'Mother and daughter Isabella Gutierrez and Anali Cornejo built Morning Glory as a family, one step at a time.',
    p2: 'It is a Christian, family-owned business, and you will feel that when you walk in. Inside there is a prayer wall where anyone can hang a handwritten note.',
    wall: 'Nourishment for the body, blessings for the soul',
    wallNote: 'From our kitchen wall',
    steps: [
      { t: 'Home', d: 'It began as an idea between family.' },
      { t: 'Reno Public Market', d: 'Our first spot outside the house.' },
      { t: 'The food truck', d: 'Juice and smoothies at events and markets around town.' },
      { t: '800 West 2nd Street', d: 'Our own front door, with a sunny deck outside.' },
    ],
    familyAlt: 'Two women smiling with a potted orchid in front of the Morning Glory sign inside the shop',
    kitchenAlt: 'Cutting oranges, carrots, beets and apples next to the juicer',
    videoAlt: 'A walk through the shop: the front door, the window counter, the sign and the prayer wall',
    pause: 'Pause video', play: 'Play video',
  },
  events: {
    title: 'Bring Morning Glory to your event',
    body: 'We cater, and the truck travels. Tell us what you are planning and we will get back to you about availability and pricing.',
    alt: 'The Morning Glory food truck, open for service on a sunny day',
    name: 'Your name', email: 'Email', phone: 'Phone (optional)', topic: 'What is it about?',
    topics: { catering: 'Catering', truck: 'Food truck at an event', cleanse: 'Juice order for a group', other: 'Something else' },
    date: 'Event date (optional)', guests: 'Guests (optional)', message: 'Tell us more', messageHint: 'Location, timing, what you would like served',
    send: 'Send message', sending: 'Sending message',
    sent: 'Message sent. We will reply by email.', another: 'Send another message',
    failTitle: 'Your message was not sent.', fail: 'Call us or message us on Instagram instead. You can copy what you wrote so you do not lose it.',
    copy: 'Copy my message', copied: 'Message copied', call: 'Call {p}', insta: 'Message on Instagram',
    errName: 'Enter your name.', errEmail: 'Enter an email address, like name@example.com.', errMessage: 'Tell us a little about what you need.',
  },
  gallery: {
    title: 'Around the shop', open: 'Open photo', close: 'Close photo', prev: 'Previous photo', next: 'Next photo',
    alts: {
      patio: 'Shaded tables on our wooden deck', 'waffle-chicken': 'Waffle with crispy chicken, bacon and microgreens', truck2: 'The Morning Glory truck with its yellow awning and menu boards',
      choc: 'A smoothie by the window with fresh lilies', spread: 'Smoothies, bowls and a bag of healthy bites on a picnic table', green: 'A green smoothie and a hot air balloon at sunrise',
      'waffle-egg': 'Waffles topped with ham, sauce and a fried egg', mangonada: 'A mangonada held up under a rainbow', tray: 'A bowl and three smoothies to go', drizzle: 'Sauce drizzled over a chicken and bacon waffle',
    },
  },
  reviews: { title: 'Kind words', google: 'Google review', instagram: 'on Instagram', more: 'See more reviews on Google' },
  visit: {
    title: 'Come see us', address: 'Address', hours: 'Hours', phone: 'Phone', follow: 'Follow', directions: 'Get directions', map: 'Map to Morning Glory, 800 W 2nd St #105, Reno',
    note: 'The truck moves around. Check Instagram for where it is today.', closed: 'Closed', everyDay: 'Every day',
  },
  footer: { slogan: 'Nourish your body. Brighten your day.', privacy: 'Privacy policy', rights: 'All rights reserved.', credit: 'Designed & Developed by', explore: 'Explore', contact: 'Contact', order: 'Order on DoorDash' },
  privacy: {
    title: 'Privacy policy', back: 'Back to Morning Glory',
    body: [
      ['What we collect', 'If you use the contact form, we receive the name, email, phone number and event details you type in. We use them only to answer you.'],
      ['What we do not collect', 'This website does not take payments, create accounts or use advertising trackers.'],
      ['Other services', 'Online orders are placed on DoorDash, and the map on this site is provided by Google. Instagram, Facebook and Google reviews open on their own sites. Each of these has its own privacy policy.'],
      ['Questions', 'Call us at (775) 519-2265 to ask about your information or to have a message you sent us deleted.'],
    ],
  },
};

type Dict = typeof en;

const es: Dict = {
  meta: {
    title: 'Morning Glory | Jugos, smoothies y desayuno en Reno, NV',
    description:
      'Barra de jugos y café familiar en el centro de Reno. Jugos naturales, smoothies, bowls de açaí, tostadas de aguacate y sándwiches de bagel en 800 W 2nd St, abierto todos los días de 8 AM a 3 PM.',
    h1: 'Morning Glory, barra de jugos y café familiar en Reno, Nevada',
  },
  nav: { home: 'Inicio', story: 'Nuestra historia', menu: 'Menú', events: 'Eventos', gallery: 'Galería', visit: 'Visítanos', order: 'Ordenar en línea', open: 'Abrir menú', close: 'Cerrar menú', skip: 'Ir al menú', main: 'Principal', other: 'English' },
  hero: { label: 'Destacados del menú', order: 'Ordenar ahora', explore: 'Ver el menú', prev: 'Anterior', next: 'Siguiente', pause: 'Pausar presentación', play: 'Reproducir presentación', show: 'Mostrar' },
  intro: {
    slogan: 'Mañanas frescas. Hermosos comienzos.',
    body: 'Morning Glory es una barra de jugos y café familiar en West 2nd Street, a unas cuadras del río Truckee. Hacemos jugos naturales, smoothies, bowls, tostadas y sándwiches de bagel todos los días de la semana.',
    openNow: 'Abierto ahora, hasta las {t}', opens: 'Cerrado ahora, abre {d} a las {t}', today: 'hoy', tomorrow: 'mañana', daily: 'Todos los días, de 8 AM a 3 PM',
    days: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  },
  inside: { title: 'Lo que lleva', body: 'Desliza y mira cómo se arma cada uno.', order: 'Ordenar' },
  fav: { title: 'Los favoritos', body: 'Los más populares de nuestro menú en DoorDash.', prev: 'Favoritos anteriores', next: 'Más favoritos', order: 'Ordenar', details: 'Detalles' },
  menu: {
    title: 'El menú', all: 'Todo', search: 'Busca por nombre o ingrediente', clear: 'Borrar búsqueda', filter: 'Categorías del menú',
    count: '{n} productos', count1: '1 producto', none: 'Nada en el menú coincide con “{q}”.', noneHelp: 'Prueba con un ingrediente, como mango o aguacate.', showAll: 'Ver todo el menú',
    favorite: 'Favorito', soldOut: 'Agotado hoy', order: 'Ordenar en DoorDash', closeItem: 'Cerrar', view: 'Ver {n}',
    illustrated: 'Se muestran los ingredientes, no el producto final.',
    raw: 'Nuestros jugos naturales no están pasteurizados. El jugo sin pasteurizar puede contener bacterias dañinas que pueden causar enfermedades graves en niños, personas mayores y personas con el sistema inmunitario debilitado.',
    prices: 'Estos son nuestros precios en DoorDash. Los precios y tamaños en la tienda pueden variar. Si tienes una alergia, llámanos antes de ordenar.',
    addTo: 'Agrégalo a cualquier orden',
  },
  story: {
    title: 'Empezó en casa, con una mamá y sus hijos',
    p1: 'Isabella Gutierrez y Anali Cornejo, madre e hija, construyeron Morning Glory en familia, un paso a la vez.',
    p2: 'Es un negocio familiar y cristiano, y se siente al entrar. Adentro hay un muro de oración donde cualquiera puede colgar una nota escrita a mano.',
    wall: 'Alimento para el cuerpo, bendiciones para el alma',
    wallNote: 'De la pared de nuestra cocina, donde está en inglés',
    steps: [
      { t: 'En casa', d: 'Todo empezó como una idea en familia.' },
      { t: 'Reno Public Market', d: 'Nuestro primer lugar fuera de casa.' },
      { t: 'El food truck', d: 'Jugos y smoothies en eventos y mercados de la ciudad.' },
      { t: '800 West 2nd Street', d: 'Nuestra propia puerta, con una terraza soleada.' },
    ],
    familyAlt: 'Dos mujeres sonriendo con una orquídea frente al letrero de Morning Glory dentro de la tienda',
    kitchenAlt: 'Cortando naranjas, zanahorias, betabel y manzanas junto al extractor',
    videoAlt: 'Un recorrido por la tienda: la entrada, la barra junto a la ventana, el letrero y el muro de oración',
    pause: 'Pausar video', play: 'Reproducir video',
  },
  events: {
    title: 'Lleva Morning Glory a tu evento',
    body: 'Hacemos catering y el food truck viaja. Cuéntanos qué planeas y te responderemos sobre disponibilidad y precios.',
    alt: 'El food truck de Morning Glory abierto en un día soleado',
    name: 'Tu nombre', email: 'Correo electrónico', phone: 'Teléfono (opcional)', topic: '¿De qué se trata?',
    topics: { catering: 'Catering', truck: 'Food truck en un evento', cleanse: 'Pedido de jugos para un grupo', other: 'Otra cosa' },
    date: 'Fecha del evento (opcional)', guests: 'Invitados (opcional)', message: 'Cuéntanos más', messageHint: 'Lugar, horario y qué te gustaría servir',
    send: 'Enviar mensaje', sending: 'Enviando mensaje',
    sent: 'Mensaje enviado. Te responderemos por correo.', another: 'Enviar otro mensaje',
    failTitle: 'Tu mensaje no se envió.', fail: 'Llámanos o escríbenos por Instagram. Puedes copiar lo que escribiste para no perderlo.',
    copy: 'Copiar mi mensaje', copied: 'Mensaje copiado', call: 'Llamar al {p}', insta: 'Escribir por Instagram',
    errName: 'Escribe tu nombre.', errEmail: 'Escribe un correo, como nombre@ejemplo.com.', errMessage: 'Cuéntanos un poco sobre lo que necesitas.',
  },
  gallery: {
    title: 'En la tienda', open: 'Abrir foto', close: 'Cerrar foto', prev: 'Foto anterior', next: 'Foto siguiente',
    alts: {
      patio: 'Mesas con sombra en nuestra terraza de madera', 'waffle-chicken': 'Waffle con pollo crujiente, tocino y microbrotes', truck2: 'El food truck de Morning Glory con su toldo amarillo y sus menús',
      choc: 'Un smoothie junto a la ventana con lirios frescos', spread: 'Smoothies, bowls y una bolsa de bocadillos en una mesa de picnic', green: 'Un smoothie verde y un globo aerostático al amanecer',
      'waffle-egg': 'Waffles con jamón, salsa y huevo frito', mangonada: 'Una mangonada bajo un arcoíris', tray: 'Un bowl y tres smoothies para llevar', drizzle: 'Salsa sobre un waffle con pollo y tocino',
    },
  },
  reviews: { title: 'Palabras bonitas', google: 'Reseña de Google', instagram: 'en Instagram', more: 'Ver más reseñas en Google' },
  visit: {
    title: 'Ven a vernos', address: 'Dirección', hours: 'Horario', phone: 'Teléfono', follow: 'Síguenos', directions: 'Cómo llegar', map: 'Mapa a Morning Glory, 800 W 2nd St #105, Reno',
    note: 'El food truck se mueve. Revisa Instagram para saber dónde está hoy.', closed: 'Cerrado', everyDay: 'Todos los días',
  },
  footer: { slogan: 'Nutre tu cuerpo. Ilumina tu día.', privacy: 'Política de privacidad', rights: 'Todos los derechos reservados.', credit: 'Diseñado y desarrollado por', explore: 'Explora', contact: 'Contacto', order: 'Ordenar en DoorDash' },
  privacy: {
    title: 'Política de privacidad', back: 'Volver a Morning Glory',
    body: [
      ['Qué recopilamos', 'Si usas el formulario de contacto, recibimos el nombre, correo, teléfono y detalles del evento que escribas. Los usamos solo para responderte.'],
      ['Qué no recopilamos', 'Este sitio no procesa pagos, no crea cuentas y no usa rastreadores de publicidad.'],
      ['Otros servicios', 'Los pedidos en línea se hacen en DoorDash y el mapa es de Google. Instagram, Facebook y las reseñas de Google se abren en sus propios sitios. Cada uno tiene su propia política de privacidad.'],
      ['Preguntas', 'Llámanos al (775) 519-2265 para preguntar por tu información o para borrar un mensaje que nos enviaste.'],
    ],
  },
};

export const dict: Record<Lang, Dict> = { en, es };
export type { Dict };
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
