// Facts the whole site shares: the config (head, schema) and the theme (buttons, footer) read them here.

export const siteUrl = 'https://landofkeys.com'

// The app's Microsoft Store page: every Download button goes there (GooglePlayBadge.vue goes to Google Play). Its host is named in privacy.md ("This website"),
// because it sees every downloader's IP. Empty sends the buttons to /download instead.
export const downloadUrl = 'https://apps.microsoft.com/detail/9MWQD2KXF518'

// The Android app's Google Play page, behind every Google Play badge. Named in privacy.md too.
export const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.menelabs.landofkeys'

// Umami website id for landofkeys.com on pulse.menelabs.com (website "Land of Keys").
export const umamiWebsiteId = 'ac9f3f74-5317-4bc3-80fa-5b5be4b1804e'

// The live Paddle client-side token (live_…), from Paddle > Developer tools > Authentication, named "Land of Keys pay page".
// Public by design: Paddle.js runs with it in the browser. Until it is set, /checkout says the payment window can't open.
export const paddleClientToken = 'live_fb691c18c3f1facc69bb4e9635d'

// What /pricing sells and /checkout opens. The price ids are live Paddle's, public like the token, and must stay the ones in the
// app API's Purchases:Prices: the webhook ignores a payment for any other price. The price text is only what the pages say.
export const products = {
  'full-course': { label: 'full course', price: '$19', priceId: 'pri_01ma6ec3xvqf3d3vgpc95ne7m1' },
  'full-course-family': { label: 'family licence', price: '$25', priceId: 'pri_01ma6ec4srnwm0j3968a2jnvwa' },
} as const
export type ProductKey = keyof typeof products

export const youtubeUrl = 'https://www.youtube.com/@landofkeys'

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
