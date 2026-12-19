// Facts the whole site shares: the config (head, schema) and the theme (buttons, footer) read them here.

export const siteUrl = 'https://landofkeys.com'

// TODO(owner): the installer or Microsoft Store URL. Until it is set, the Download buttons go to /download,
// which says the app is on its way. When it is set, name its host in privacy.md ("This website"): it sees every downloader's IP.
export const downloadUrl = ''

// Umami website id for landofkeys.com on pulse.menelabs.com (website "Land of Keys").
export const umamiWebsiteId = 'ac9f3f74-5317-4bc3-80fa-5b5be4b1804e'

// The live Paddle client-side token (live_…), from Paddle > Developer tools > Authentication, named "Land of Keys pay page".
// Public by design: Paddle.js runs with it in the browser. Until it is set, /checkout says the payment window can't open.
export const paddleClientToken = 'live_fb691c18c3f1facc69bb4e9635d'

export const contactEmail = 'hello@landofkeys.com'

export const company = {
  name: 'Menelabs',
  legalName: 'Menelabs O.E.',
  url: 'https://menelabs.com',
  city: 'Athens',
  country: 'Greece',
  founded: 2014,
}

export const founder = {
  name: 'Menelaos Vergis',
  role: 'Founder of Menelabs',
  url: 'https://menelaos.vergis.net',
}
