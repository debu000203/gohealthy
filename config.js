// Shop settings. Lines marked TO CONFIRM still need checking before launch.
window.SITE = {
  // true shows a "sample menu" note at the top. Set to false at launch.
  preview: false,

  name: 'GO HEALTHY',
  tagline: { en: 'Eat Smart. Live Healthy.', bn: 'স্মার্ট খান। সুস্থ থাকুন।' },

  phone: '+8801730474924',     // shown on the page and used for the Call button
  whatsapp: '8801730474924',   // orders are sent to this WhatsApp (digits only, with country code)

  // TO CONFIRM: is this a bKash or a Nagad merchant number?
  wallet: { name: 'bKash / Nagad', number: '01730474924' },

  deliveryFee: 80,             // taka, one fee for everyone
  packageDeliveryIncluded: true, // TO CONFIRM: is delivery included in package prices?
  areas: [
    { en: 'Banani', bn: 'বনানী' },
    { en: 'Gulshan', bn: 'গুলশান' },
    { en: 'Baridhara', bn: 'বারিধারা' }
  ],

  // Delivery windows, 24-hour time
  meals: [
    { id: 'breakfast', from: '08:00', to: '11:00' },
    { id: 'lunch', from: '12:00', to: '15:00' },
    { id: 'dinner', from: '19:00', to: '22:00' }
  ],
  leadMinutes: 60,   // orders must be placed at least this long before delivery
  slotMinutes: 30,   // gap between delivery times customers can pick
  daysAhead: 6,      // how many days ahead customers can order single foods
  packageStartDays: 14, // how many days ahead a package can start

  packageAdvance: 0.5, // packages: half paid before the start
  itemAdvance: 0,      // TO CONFIRM: do single-food orders need an advance? 0 = no

  facebookUrl: '',   // the Facebook page link, once it exists
  messengerUrl: '',  // https://m.me/<page name>, once the Facebook page exists

  // Filled in after the Google Sheet is set up. Empty = use menu.js and WhatsApp only.
  orderEndpoint: '',
  menuCsvUrl: '',
  codesCsvUrl: ''
};
