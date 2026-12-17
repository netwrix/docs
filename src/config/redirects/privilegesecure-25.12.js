// Redirects for Netwrix Privilege Secure 25.12.
//
// 25.12 is no longer published; 26.12 replaces it. The 25.12 version root redirects to the 26.12
// landing page. 25.12 used a different page layout, so its other addresses are not redirected.

const PRODUCT_PATH = '/docs/privilegesecure';

export const privilegeSecure2512Redirects = [
  { from: `${PRODUCT_PATH}/25_12`, to: `${PRODUCT_PATH}/26_12` },
];
