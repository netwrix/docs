// Redirects for Directory Manager 11.2 pages that were merged into other pages.
// The $Credentials page was merged into "Before you script with the Management Shell".

const BASE = '/docs/directorymanager/11_2/managementshell';

export const directoryManager112Redirects = [
  { from: `${BASE}/setthecredential`, to: `${BASE}/beforeyouscript` },
  // 11.2 is the latest version, so the page also had an address without a version.
  { from: '/docs/directorymanager/managementshell/setthecredential', to: `${BASE}/beforeyouscript` },
];
