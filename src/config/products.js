/**
 * Centralized product configuration for Netwrix documentation site
 *
 * This file contains all product definitions, versions, and metadata.
 * It serves as the single source of truth for product information across the entire site.
 *
 * Benefits:
 * - Single place to add/remove products and versions
 * - Consistent product names and routing across all components
 * - Automatic generation of Docusaurus plugins and routes
 * - Easier maintenance and fewer places for errors
 */

import { isIndexableSite } from './indexing.js';

/**
 * @typedef {Object} ProductVersion
 * @property {string} version - Version string (e.g., "12.0", "saas")
 * @property {string} label - Display label for the version
 * @property {boolean} isLatest - Whether this is the latest version
 * @property {string} [sidebarFile] - Custom sidebar file path (defaults to generated path)
 * @property {string} [kbSource] - Optional override for the KB source directory for this version (relative to repo root). When set, this version pulls KB articles from this directory instead of the product-level default (docs/kb/<productId>/).
 * @property {boolean} [kb] - Set to false to give this version no Knowledge Base section. The KB copy script skips the version (and removes any previously copied kb/ folder) instead of falling back to the product-level KB source. Defaults to true.
 */

/**
 * @typedef {Object} Product
 * @property {string} id - Unique product identifier
 * @property {string} name - Display name
 * @property {string} description - Short description
 * @property {string} path - Base documentation path
 * @property {ProductVersion[]} versions - Available versions
 * @property {string} [defaultVersion] - Default version to use
 * @property {string[]} [categories] - Product categories (can belong to multiple)
 * @property {string} [icon] - Icon for the product
 * @property {string} [navbarGroup] - Products sharing a navbarGroup are shown as one nested submenu with this label inside their category dropdown
 * @property {boolean} [hideFromNavbar] - Leave the product out of the navbar dropdowns and the landing page. Its pages stay reachable by URL.
 * @property {boolean} [devOnly] - Build the product on docs-dev and locally but not on the production site (docs.netwrix.com). The pages still merge to main with the rest of dev; production just doesn't build them. Remove the flag to release the product.
 * @property {boolean} [noIndex] - Keep the product out of search engines and site search: its pages carry a noindex tag and are left out of the sitemap, production robots.txt disallows its routes, and it is not offered in the search product filter. Pair with hideFromNavbar for an unlisted product such as a beta.
 */

/**
 * All Netwrix products and their configurations
 * @type {Product[]}
 */
const ALL_PRODUCTS = [
  {
    id: '1secure',
    name: '1Secure',
    description: 'SaaS application that collects data from on-premises and cloud environments and reports on changes such as account and group membership changes',
    path: 'docs/1secure',
    categories: ['Data Security Posture Management (DSPM)'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/1secure.js',
      },
    ],
  },
  {
    id: '1secureaisecurity',
    name: '1Secure AI Security',
    description: 'Pre-release documentation for Netwrix 1Secure AI Security',
    path: 'docs/1secureaisecurity',
    categories: ['Data Security Posture Management (DSPM)'],
    icon: '',
    hideFromNavbar: true, // Unlisted beta: reachable by URL only
    noIndex: true,
    devOnly: true, // Not built on production until the beta is released
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/1secureaisecurity.js',
        kb: false, // No Knowledge Base for the beta
      },
    ],
  },
  {
    id: 'accessanalyzer',
    name: 'Access Analyzer',
    description: 'Automate collection and analysis of data across files, directories, and other critical IT assets to audit access and permissions (formerly Enterprise Auditor)',
    path: 'docs/accessanalyzer',
    categories: ['Data Security Posture Management (DSPM)', 'Identity Threat Detection & Response (ITDR)'],
    icon: '',
    versions: [
      {
        version: '26.1',
        label: '26.1',
        isLatest: true,
        sidebarFile: './sidebars/accessanalyzer/26.1.js',
        kb: false, // No Knowledge Base section: the docs/kb/accessanalyzer articles apply to 12.0 and 11.6 only
      },
      {
        version: '12.0',
        label: '12.0',
        isLatest: false,
        sidebarFile: './sidebars/accessanalyzer/12.0.js',
      },
      {
        version: '11.6',
        label: '11.6',
        isLatest: false,
        sidebarFile: './sidebars/accessanalyzer/11.6.js',
      },
    ],
    defaultVersion: '26.1',
  },
  {
    id: 'accessinformationcenter',
    name: 'Access Information Center',
    description: 'Web application for self-service access requests, resource ownership, access reviews, and resource audit reports built on Access Analyzer data',
    path: 'docs/accessinformationcenter',
    categories: ['Other'],
    icon: '',
    versions: [
      {
        version: '12.0',
        label: '12.0',
        isLatest: true,
        sidebarFile: './sidebars/accessinformationcenter/12.0.js',
      },
      {
        version: '11.6',
        label: '11.6',
        isLatest: false,
        sidebarFile: './sidebars/accessinformationcenter/11.6.js',
      },
    ],
    defaultVersion: '12.0',
  },
  {
    id: 'activitymonitor',
    name: 'Activity Monitor',
    description: 'Deploy agents that monitor activity in real time and send event data to other Netwrix products for reporting and alerting',
    path: 'docs/activitymonitor',
    categories: ['Other'],
    icon: '',
    versions: [
      {
        version: '10.2',
        label: '10.2',
        isLatest: true,
        sidebarFile: './sidebars/activitymonitor/10.2.js',
      },
      {
        version: '10.0',
        label: '10.0',
        isLatest: false,
        sidebarFile: './sidebars/activitymonitor/10.0.js',
      },
      {
        version: '9.0',
        label: '9.0',
        isLatest: false,
        sidebarFile: './sidebars/activitymonitor/9.0.js',
      },
      {
        version: '8.0',
        label: '8.0',
        isLatest: false,
        sidebarFile: './sidebars/activitymonitor/8.0.js',
      },
      {
        version: '7.1',
        label: '7.1',
        isLatest: false,
        sidebarFile: './sidebars/activitymonitor/7.1.js',
      },
    ],
    defaultVersion: '10.2',
  },
  {
    id: 'auditor',
    name: 'Auditor',
    description: 'Visibility platform for user behavior analysis and risk mitigation across changes, configurations, and access in hybrid IT environments',
    path: 'docs/auditor',
    categories: ['Directory Management', 'Data Security Posture Management (DSPM)'],
    icon: '',
    versions: [
      {
        version: '10.9',
        label: '10.9',
        isLatest: true,
        sidebarFile: './sidebars/auditor/10.9.js',
      },
      {
        version: '10.8',
        label: '10.8',
        isLatest: false,
        sidebarFile: './sidebars/auditor/10.8.js',
      },
      {
        version: '10.7',
        label: '10.7',
        isLatest: false,
        sidebarFile: './sidebars/auditor/10.7.js',
      },
    ],
    defaultVersion: '10.9',
  },
  {
    id: 'changetracker',
    name: 'Change Tracker',
    description: 'Real-time change monitoring and alerts',
    path: 'docs/changetracker',
    categories: ['Endpoint Management'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/changetracker.js',
        apiSidebarPath: './docs/changetracker/api/reference/sidebar.ts',
      },
    ],
  },
  {
    id: 'customer',
    name: 'Customer Portal & Training Guide',
    description: 'Access customer resources and training materials',
    path: 'docs/customer',
    categories: ['Other'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/customer.js',
      },
    ],
  },
  {
    id: 'dataclassification',
    name: 'Data Classification',
    description: 'Identify and classify important and sensitive data across enterprise content to reduce risk',
    path: 'docs/dataclassification',
    categories: ['Data Security Posture Management (DSPM)'],
    icon: '🏷️',
    versions: [
      {
        version: '5.8',
        label: '5.8',
        isLatest: true,
        sidebarFile: './sidebars/dataclassification/5.8.js',
      },
      {
        version: '5.7',
        label: '5.7',
        isLatest: false,
        sidebarFile: './sidebars/dataclassification/5.7.js',
      },
      {
        version: '5.6.2',
        label: '5.6.2',
        isLatest: false,
        sidebarFile: './sidebars/dataclassification/5.6.2.js',
      },
    ],
    defaultVersion: '5.8',
  },
  {
    id: 'directorymanager',
    name: 'Directory Manager',
    description: 'Automate group, user, and password management in Active Directory and Microsoft Entra ID',
    path: 'docs/directorymanager',
    categories: ['Identity Management', 'Directory Management'],
    icon: '',
    versions: [
      {
        version: '11.2',
        label: '11.2',
        isLatest: true,
        sidebarFile: './sidebars/directorymanager/11.2.js',
      },
      {
        version: '11.1',
        label: '11.1',
        isLatest: false,
        sidebarFile: './sidebars/directorymanager/11.1.js',
      },
      {
        version: '11.0',
        label: '11.0',
        isLatest: false,
        sidebarFile: './sidebars/directorymanager/11.0.js',
      },
    ],
    defaultVersion: '11.2',
  },
  {
    id: 'policypak',
    name: 'PolicyPak',
    description: 'Endpoint management software that secures end users and enforces policy on desktops and laptops',
    path: 'docs/policypak',
    categories: ['Endpoint Management'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/policypak.js',
      },
    ],
  },
  {
    id: 'endpointprotector',
    name: 'Endpoint Protector',
    description: 'Data loss prevention for endpoints: device control, content-aware protection, eDiscovery, and enforced encryption',
    path: 'docs/endpointprotector',
    categories: ['Endpoint Management'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/endpointprotector/epp.js',
      },
    ],
    defaultVersion: 'current',
  },
  {
    id: 'identitymanager',
    name: 'Identity Manager',
    description: 'Identity governance and administration (IGA): manage identities, assign entitlements across systems, and check that assignments keep complying with policy (formerly Usercube)',
    path: 'docs/identitymanager',
    categories: ['Identity Management'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/identitymanager/current.js',
        customRoutePath: 'docs/identitymanager/current',
        customDocPath: 'docs/identitymanager/current',
      },
      {
        version: '7.0',
        label: '7.0',
        isLatest: false,
        sidebarFile: './sidebars/identitymanager/7.0.js',
      },
      {
        version: '6.1',
        label: '6.1',
        isLatest: false,
        sidebarFile: './sidebars/identitymanager/6.1.js',
      },
    ],
    defaultVersion: 'current',
  },
  {
    id: 'partner',
    name: 'Partner Certification Guide',
    description: 'Learn about partner training materials',
    path: 'docs/partner',
    categories: ['Other'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/partner.js',
      },
    ],
  },
  {
    id: 'passwordpolicyenforcer',
    name: 'Password Policy Enforcer',
    description: 'Enforce strong password policies',
    path: 'docs/passwordpolicyenforcer',
    categories: ['Directory Management'],
    icon: '',
    versions: [
      {
        version: '12.2',
        label: '12.2',
        isLatest: true,
        sidebarFile: './sidebars/passwordpolicyenforcer/12.2.js',
      },
      {
        version: '12.1',
        label: '12.1',
        isLatest: false,
        hidden: true,
        sidebarFile: './sidebars/passwordpolicyenforcer/12.1.js',
      },
      {
        version: '12.0',
        label: '12.0',
        isLatest: false,
        hidden: true,
        sidebarFile: './sidebars/passwordpolicyenforcer/12.0.js',
      },
      {
        version: '11.2',
        label: '11.2',
        isLatest: false,
        hidden: true,
        sidebarFile: './sidebars/passwordpolicyenforcer/11.2.js',
      },
      {
        version: '11.1',
        label: '11.1',
        isLatest: false,
        hidden: true,
        sidebarFile: './sidebars/passwordpolicyenforcer/11.1.js',
      },
      {
        version: '11.0',
        label: '11.0',
        isLatest: false,
        hidden: true,
        sidebarFile: './sidebars/passwordpolicyenforcer/11.0.js',
      },
      {
        version: '10.2',
        label: '10.2',
        isLatest: false,
        hidden: true,
        sidebarFile: './sidebars/passwordpolicyenforcer/10.2.js',
      },
    ],
    defaultVersion: '12.2',
  },
  {
    id: 'passwordreset',
    name: 'Password Reset',
    description: 'Self-service password reset solution',
    path: 'docs/passwordreset',
    categories: ['Other'],
    icon: '',
    versions: [
      {
        version: '3.3',
        label: '3.3',
        isLatest: false,
        sidebarFile: './sidebars/passwordreset/3.3.js',
      },
      {
        version: '3.23',
        label: '3.23',
        isLatest: false,
        hidden: true,
        sidebarFile: './sidebars/passwordreset/3.23.js',
      },
    ],
    defaultVersion: '3.3',
  },
  {
    id: 'passwordsecure',
    name: 'Password Secure',
    description: 'Enterprise password manager for passwords and other security-relevant data such as documents and certificates',
    path: 'docs/passwordsecure',
    categories: ['Identity Management'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/passwordsecure/current.js',
        customRoutePath: 'docs/passwordsecure/current',
        customDocPath: 'docs/passwordsecure/current'
      },
      {
        version: '9.3',
        label: '9.3',
        isLatest: false,
        sidebarFile: './sidebars/passwordsecure/9.3.js',
      },
      {
        version: '9.2',
        label: '9.2',
        isLatest: false,
        sidebarFile: './sidebars/passwordsecure/9.2.js',
      }
    ],
    defaultVersion: 'current',
  },
  {
    id: 'pingcastleenterprise',
    name: 'PingCastle Enterprise',
    description: 'Centralized Active Directory security assessment and monitoring',
    path: 'docs/pingcastleenterprise',
    categories: ['Identity Threat Detection & Response (ITDR)'],
    navbarGroup: 'PingCastle',
    icon: '',
    versions: [
      {
        version: '4.1',
        label: '4.1',
        isLatest: true,
        sidebarFile: './sidebars/pingcastleenterprise/4.1.js',
      },
      {
        version: '4.0',
        label: '4.0',
        isLatest: false,
        sidebarFile: './sidebars/pingcastleenterprise/4.0.js',
      },
      {
        version: '3.5',
        label: '3.5',
        isLatest: false,
        sidebarFile: './sidebars/pingcastleenterprise/3.5.js',
      },
    ],
    defaultVersion: '4.1',
  },
  {
    id: 'pingcastlepro',
    name: 'PingCastle Pro',
    description: 'Scheduled Active Directory security assessment with a central console',
    path: 'docs/pingcastlepro',
    categories: ['Identity Threat Detection & Response (ITDR)'],
    navbarGroup: 'PingCastle',
    icon: '',
    versions: [
      {
        version: '4.1',
        label: '4.1',
        isLatest: true,
        kbSource: 'docs/kb/pingcastleenterprise',
        sidebarFile: './sidebars/pingcastlepro/4.1.js',
      },
      {
        version: '3.5',
        label: '3.5',
        isLatest: false,
        kbSource: 'docs/kb/pingcastleenterprise',
        sidebarFile: './sidebars/pingcastlepro/3.5.js',
      },
    ],
    defaultVersion: '4.1',
  },
  {
    id: 'pingcastlecommunity',
    name: 'PingCastle Community',
    description: 'Free Active Directory security assessment tool',
    path: 'docs/pingcastlecommunity',
    categories: ['Identity Threat Detection & Response (ITDR)'],
    navbarGroup: 'PingCastle',
    icon: '',
    versions: [
      {
        version: '4.1',
        label: '4.1',
        isLatest: true,
        sidebarFile: './sidebars/pingcastlecommunity/4.1.js',
      },
      {
        version: '4.0',
        label: '4.0',
        isLatest: false,
        sidebarFile: './sidebars/pingcastlecommunity/4.0.js',
      },
      {
        version: '3.5',
        label: '3.5',
        isLatest: false,
        sidebarFile: './sidebars/pingcastlecommunity/3.5.js',
      },
    ],
    defaultVersion: '4.1',
  },
  {
    id: 'platgovnetsuite',
    name: 'Strongpoint for NetSuite',
    description: 'NetSuite SuiteApp that catalogs customizations, tracks changes, and keeps documentation up to date automatically',
    path: 'docs/platgovnetsuite',
    categories: ['Identity Management'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/platgovnetsuite.js',
      },
    ],
  },
  {
    id: 'platgovnetsuiteflashlight',
    name: 'Strongpoint for NetSuite Flashlight',
    description: 'Lightweight NetSuite documentation and analysis',
    path: 'docs/platgovnetsuiteflashlight',
    categories: ['Other'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/platgovnetsuiteflashlight.js',
      },
    ],
  },
  {
    id: 'platgovsalesforce',
    name: 'Strongpoint for Salesforce',
    description: 'Catalogs Salesforce customizations, tracks changes, and keeps documentation up to date automatically',
    path: 'docs/platgovsalesforce',
    categories: ['Identity Management'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/platgovsalesforce.js',
      },
    ],
  },
  {
    id: 'platgovsalesforceflashlight',
    name: 'Platform Governance for Salesforce Flashlight',
    description: 'Lightweight Salesforce documentation and analysis',
    path: 'docs/platgovsalesforceflashlight',
    categories: ['Other'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/platgovsalesforceflashlight.js',
      },
    ],
  },
  {
    id: 'privilegesecure',
    name: 'Privilege Secure',
    description: 'Just-in-time, just-enough privileged access for administrators and help desk staff, without standing privileged accounts',
    path: 'docs/privilegesecure',
    categories: ['Privileged Access Management (PAM)'],
    icon: '',
    versions: [
      {
        version: '26.12',
        label: '26.12',
        isLatest: true,
        sidebarFile: './sidebars/privilegesecure/26.12.js',
        apiSidebarPath: './docs/privilegesecure/26.12/api/reference/sidebar.ts',
      },
      {
        version: '26.07',
        label: '26.07',
        isLatest: false,
        sidebarFile: './sidebars/privilegesecure/26.07.js',
        apiSidebarPath: './docs/privilegesecure/26.07/api/reference/sidebar.ts',
      },
      {
        version: '26.03',
        label: '26.03',
        isLatest: false,
        sidebarFile: './sidebars/privilegesecure/26.03.js',
      },
      {
        version: '25.12',
        label: '25.12',
        isLatest: false,
        hidden: true, // Not offered in the version switcher or menus; its pages stay reachable by URL
        sidebarFile: './sidebars/privilegesecure/25.12.js',
      },
    ],
    defaultVersion: '26.12',
  },
  {
    id: 'privilegesecurediscovery',
    name: 'Privilege Secure for Discovery',
    description: 'Discover privileged accounts on Windows and Linux systems and grant just-in-time access (formerly Remediant SecureONE)',
    path: 'docs/privilegesecurediscovery',
    categories: ['Privileged Access Management (PAM)'],
    icon: '',
    versions: [
      {
        version: 'current',
        label: 'Current',
        isLatest: true,
        sidebarFile: './sidebars/privilegesecurediscovery.js',
        apiSidebarPath: './docs/privilegesecurediscovery/integrations/api/reference/sidebar.ts',
      },
    ],
  },
  {
    id: 'recoveryforactivedirectory',
    name: 'Recovery for Active Directory',
    description: 'Identity backup and recovery',
    path: 'docs/recoveryforactivedirectory',
    categories: ['Identity Threat Detection & Response (ITDR)'],
    icon: '',
    hideFromNavbar: true, // Old product name, superseded by Identity Recovery
    versions: [
      {
        version: '3.1',
        label: '3.1',
        isLatest: true,
        sidebarFile: './sidebars/identityrecovery/3.1.js',
        customLink: '/docs/identityrecovery/3_1', // Points to Identity Recovery
      },
      {
        version: '2.6',
        label: '2.6',
        isLatest: false,
        sidebarFile: './sidebars/recoveryforactivedirectory/2.6.js',
      },
    ],
    defaultVersion: '2.6',
  },
  {
    id: 'identityrecovery',
    name: 'Identity Recovery',
    description: 'Roll back and recover Active Directory objects, attributes, domain controllers, or whole forests to a known good state',
    path: 'docs/identityrecovery',
    categories: ['Identity Threat Detection & Response (ITDR)'],
    icon: '',
    versions: [
      {
        version: '3.1',
        label: '3.1',
        isLatest: true,
        sidebarFile: './sidebars/identityrecovery/3.1.js',
      },
      {
        version: '2.6',
        label: '2.6',
        isLatest: false,
        sidebarFile: './sidebars/recoveryforactivedirectory/2.6.js',
        customLink: '/docs/recoveryforactivedirectory/2_6', // Points to Recovery for AD
      },
    ],
    defaultVersion: '3.1',
  },
  {
    id: 'threatmanager',
    name: 'Threat Manager',
    description: 'Detect and respond to abnormal behavior and advanced attacks against Active Directory and file systems',
    path: 'docs/threatmanager',
    categories: ['Identity Threat Detection & Response (ITDR)'],
    icon: '',
    versions: [
      {
        version: '3.4',
        label: '3.4',
        isLatest: true,
        sidebarFile: './sidebars/threatmanager/3.4.js',
      },
      {
        version: '3.3',
        label: '3.3',
        isLatest: false,
        sidebarFile: './sidebars/threatmanager/3.3.js',
      },
      {
        version: '3.2',
        label: '3.2',
        isLatest: false,
        sidebarFile: './sidebars/threatmanager/3.2.js',
      },
      {
        version: '3.1',
        label: '3.1',
        isLatest: false,
        sidebarFile: './sidebars/threatmanager/3.1.js',
      },
      {
        version: '3.0',
        label: '3.0',
        isLatest: false,
        hidden: true,
        sidebarFile: './sidebars/threatmanager/3.0.js',
      },
    ],
    defaultVersion: '3.4',
  },
  {
    id: 'threatprevention',
    name: 'Threat Prevention',
    description: 'Real-time protective layer around Active Directory, Exchange, and file systems that blocks risky activity',
    path: 'docs/threatprevention',
    categories: ['Identity Threat Detection & Response (ITDR)'],
    icon: '',
    versions: [
      {
        version: '8.1',
        label: '8.1',
        isLatest: true,
        sidebarFile: './sidebars/threatprevention/8.1.js',
      },
      {
        version: '8.0',
        label: '8.0',
        isLatest: false,
        sidebarFile: './sidebars/threatprevention/8.0.js',
      },
      {
        version: '7.5',
        label: '7.5',
        isLatest: false,
        sidebarFile: './sidebars/threatprevention/7.5.js',
      }
    ],
    defaultVersion: '8.1',
  },
];

/**
 * True when this build is for the production site (docs.netwrix.com). The
 * client bundle has no APP_EXTERNAL_URL, so there it is false and devOnly
 * products stay in the list. That is harmless: they have no routes in production.
 */
function isProductionBuild() {
  const url = typeof process !== 'undefined' ? process.env?.APP_EXTERNAL_URL : undefined;
  return Boolean(url) && isIndexableSite(url);
}

/**
 * Products the site builds. Products flagged devOnly are left out of the
 * production build, so they get no plugin, routes, or pages there.
 * @type {Product[]}
 */
export const PRODUCTS = ALL_PRODUCTS.filter((product) => !(product.devOnly && isProductionBuild()));

/**
 * Product categories with their metadata
 */
export const PRODUCT_CATEGORIES = [
  {
    id: 'identity-management',
    title: 'Identity Management',
    description: 'Comprehensive identity and user management solutions',
    icon: '',
  },
  {
    id: 'pam',
    title: 'Privileged Access Management (PAM)',
    description: 'Control and monitor privileged access to critical systems',
    icon: '',
  },
  {
    id: 'directory-management',
    title: 'Directory Management',
    description: 'Active Directory management and password policy enforcement',
    icon: '',
  },
  {
    id: 'endpoint-management',
    title: 'Endpoint Management',
    description: 'Comprehensive endpoint protection and policy management',
    icon: '',
  },
  {
    id: 'dspm',
    title: 'Data Security Posture Management (DSPM)',
    description: "Protect and classify your organization's sensitive data",
    icon: '',
  },
  {
    id: 'itdr',
    title: 'Identity Threat Detection & Response (ITDR)',
    description: 'Advanced threat detection and incident response capabilities',
    icon: '',
  },
  {
    id: 'other',
    title: 'Other',
    description: 'Additional security and management tools',
    icon: '',
  },
];

// Utility functions for working with product configurations

/**
 * Convert version string to URL-safe format (dots to underscores)
 */
export function versionToUrl(version) {
  if (version === 'current' || version === 'saas') return version;
  return version.replace(/\./g, '_');
}

/**
 * Convert URL version back to display format (underscores to dots)
 */
export function urlToVersion(urlVersion) {
  if (urlVersion === 'current' || urlVersion === 'saas') return urlVersion;
  return urlVersion.replace(/_/g, '.');
}

/**
 * Generate Docusaurus plugin ID for a product version
 */
export function generatePluginId(productId, version) {
  if (version === 'current') return productId;
  return `${productId}${versionToUrl(version)}`;
}

/**
 * Generate route base path for a product version
 */
export function generateRouteBasePath(productPath, version) {
  if (version === 'current') return productPath;
  return `${productPath}/${versionToUrl(version)}`;
}

/**
 * Generate file system path for a product version
 */
export function generateDocPath(productPath, version) {
  if (version === 'current') return productPath;
  return `${productPath}/${version}`;
}

/**
 * Get all products for a specific category
 */
export function getProductsByCategory(category) {
  return PRODUCTS.filter((product) => product.categories && product.categories.includes(category));
}

/**
 * Get a product by its ID
 */
export function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id);
}

/**
 * Get the default (latest) version for a product
 */
export function getDefaultVersion(product) {
  if (product.defaultVersion) {
    return product.versions.find((v) => v.version === product.defaultVersion);
  }
  return product.versions.find((v) => v.isLatest) || product.versions[0];
}

/**
 * Get the DOCS_PRODUCT env var (single-product build filter), or null if unset.
 */
export function getTargetProductId() {
  return process.env.DOCS_PRODUCT || null;
}

/**
 * Whether DOCS_PRODUCT_LATEST_ONLY=true — scopes a single-product build to its latest version only.
 */
export function isLatestOnly() {
  return process.env.DOCS_PRODUCT_LATEST_ONLY === 'true';
}

/**
 * Get the products to build. Filters to DOCS_PRODUCT when set.
 * Throws on a typo'd DOCS_PRODUCT instead of silently building an empty site.
 */
export function getActiveProducts() {
  const target = getTargetProductId();
  if (!target) return PRODUCTS;
  if (target === 'kb') return [];
  const match = PRODUCTS.filter(p => p.id === target);
  if (match.length === 0) {
    throw new Error(
      `DOCS_PRODUCT="${target}" does not match any product id. Valid ids: ${PRODUCTS.map(p => p.id).join(', ')}`
    );
  }
  return match;
}

/**
 * Get the versions to build for a product. Scopes to the latest version only when
 * DOCS_PRODUCT_LATEST_ONLY=true and this is the DOCS_PRODUCT target product.
 */
export function getActiveVersions(product) {
  if (!isLatestOnly() || product.id !== getTargetProductId()) return product.versions;
  const latest = getDefaultVersion(product);
  return product.versions.filter(v => v.version === latest.version);
}

/**
 * Build a map of product ID → latest URL-version string.
 * Used by the evergreen-links redirect config to generate version-less aliases.
 * Skips single-version 'current' products (their URLs are already version-less).
 */
export function getLatestVersionUrlMap() {
  const map = {};
  for (const product of PRODUCTS) {
    if (product.versions.length === 1 && product.versions[0].version === 'current') continue;
    const latest = getDefaultVersion(product);
    if (!latest) continue;
    const urlVersion = latest.customRoutePath
      ? latest.customRoutePath.split('/').pop()
      : versionToUrl(latest.version);
    map[product.id] = urlVersion;
  }
  return map;
}

/**
 * Create product map for route matching (used by ProductMetaTags)
 */
export function createProductMap() {
  const map = {};
  const injectSubDir = ['kb'];
  getActiveProducts().forEach((product) => {
    map[`/${product.path}`] = product.name;
    injectSubDir.forEach((subDir) => {
      const injectedPath = product.path.replace('docs/', `docs/${subDir}/`);
      map[`/${injectedPath}`] = product.name;
    })
  });
  return map;
}

/**
 * Get the first product (for default homepage link)
 */
export function getDefaultProduct() {
  return PRODUCTS[0];
}

/**
 * Folder under docs/kb/ that holds a product's KB articles. Legacy names differ from the product id.
 * Shared by the KB copy script and the raw-Markdown link helper.
 */
export function getKbFolderName(productId) {
  return productId === 'recoveryforactivedirectory' || productId === 'identityrecovery'
    ? 'recoveryad'
    : productId;
}

/**
 * Check if a product has KB content
 */
export function hasKBContent(productId) {
  const kbProducts = [
    '1secure', 'accessanalyzer', 'accessinformationcenter', 'activitymonitor',
    'auditor', 'changetracker', 'dataclassification', 'directorymanager',
    'policypak', 'endpointprotector', 'passwordpolicyenforcer',
    'passwordreset', 'pingcastleenterprise', 'pingcastlepro', 'privilegesecure', 'privilegesecurediscovery',
    'threatmanager', 'threatprevention'
  ];
  return kbProducts.includes(productId);
}

function camelToTitleCase(str) {
  return str.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase()).trim();
}

function transformApiSidebarLabels(items) {
  return items.map(item => {
    if (item.type === 'category') {
      return {
        ...item,
        label: /\s/.test(item.label) ? item.label : camelToTitleCase(item.label),
        items: item.items ? transformApiSidebarLabels(item.items) : item.items,
      };
    }
    if (item.type === 'doc' && item.label) {
      return { ...item, label: item.label.replace(/\.$/, '') };
    }
    return item;
  });
}


/**
 * Generate all Docusaurus plugin configurations
 */
export function generateDocusaurusPlugins({ apiSidebars = {} } = {}) {
  const plugins = [];

  // Filter products if DOCS_PRODUCT environment variable is set
  const targetProduct = getTargetProductId();
  const productsToProcess = getActiveProducts();

  productsToProcess.forEach((product) => {
    getActiveVersions(product).forEach((version) => {
      const pluginId = generatePluginId(product.id, version.version);
      // Use explicit paths if specified (e.g., for multi-versioned products with 'current')
      // Otherwise use standard path generation
      const routeBasePath = version.customRoutePath || generateRouteBasePath(product.path, version.version);
      const docPath = version.customDocPath || generateDocPath(product.path, version.version);

      // Look up the pre-loaded API sidebar items for this version (loaded by docusaurus.config.js).
      // Transform camelCase tag-category labels (e.g. "agentProcesses") → Title Case ("Agent Processes").
      const apiSidebarItems = version.apiSidebarPath
        ? transformApiSidebarLabels(apiSidebars[version.apiSidebarPath] || [])
            .filter(item => !(item.type === 'doc' && (item.id?.endsWith('/changetracker-hub') || item.id?.endsWith('/netwrix-privilege-secure-for-access-management-api') || item.id?.endsWith('/netwrix-privilege-secure-for-discovery-api'))))
        : [];

      // Build plugin configuration
      const pluginConfig = {
        id: pluginId,
        path: docPath,
        routeBasePath: routeBasePath,
        sidebarPath: version.sidebarFile,
        editUrl: 'https://github.com/netwrix/docs/tree/main/',
        exclude: ['**/CLAUDE.md', '**/docs-staging/**', '**/_partials/**'],
        // Use ApiItem as the doc renderer when this plugin contains API reference docs.
        // ApiItem sets up the Redux Provider required by the API explorer components.
        // It falls back to normal DocItem layout for pages without `api` frontmatter.
        ...(version.apiSidebarPath && { docItemComponent: '@theme/ApiItem' }),
        sidebarItemsGenerator: async function({ defaultSidebarItemsGenerator, ...args }) {
          const sidebarItems = await defaultSidebarItemsGenerator(args);

          // Replace the autogenerated flat listing for API reference directories
          // with the structured sidebar produced by docusaurus-plugin-openapi-docs.
          // The directory is marked via _category_.json customProps.isGeneratedApiSidebar.
          function injectApiSidebar(items) {
            return items.map(item => {
              if (item.customProps?.isGeneratedApiSidebar && apiSidebarItems.length > 0) {
                return { ...item, items: apiSidebarItems };
              }
              if (item.items) {
                return { ...item, items: injectApiSidebar(item.items) };
              }
              return item;
            });
          }

          function filterPartials(items) {
            return items.filter(item => {
              if (item.label?.includes('_partials') || item.id?.includes('_partials')) {
                return false;
              }
              if (item.items) {
                item.items = filterPartials(item.items);
              }
              return true;
            });
          }

          const processed = apiSidebarItems.length > 0
            ? injectApiSidebar(sidebarItems)
            : sidebarItems;
          return filterPartials(processed);
        },
        versions: {
          current: {
            label: version.label,
            ...(product.noIndex && { noIndex: true }),
          },
        },
      };

      plugins.push([
        '@docusaurus/plugin-content-docs',
        pluginConfig,
      ]);
    });
  });

  // Add KB plugin for centralized Knowledge Base content (only if not building KB exclusively)
  if (targetProduct !== 'kb') {
    plugins.push([
      '@docusaurus/plugin-content-docs',
      {
        id: 'kb',
        path: 'docs/kb',
        routeBasePath: 'docs/kb',
        sidebarPath: false, // KB uses individual sidebars in product plugins
        editUrl: 'https://github.com/netwrix/docs/tree/main/',
        exclude: ['**/CLAUDE.md', '**/docs-staging/**', '**/_partials/**'],
        versions: {
          current: {
            label: 'Knowledge Base',
          },
        },
      },
    ]);
  }

  return plugins;
}

/**
 * Generate product categories for HomepageFeatures component
 */
export function generateProductCategories(activeProductIds, activeVersionsByProduct) {
  // activeProductIds/activeVersionsByProduct let callers bundled by rspack/webpack
  // (e.g. HomepageFeatures) pass build-time values through customFields, since
  // process.env isn't readable from that bundled code (see docusaurus.config.js).
  const activeIds = new Set(activeProductIds ?? getActiveProducts().map(p => p.id));

  return PRODUCT_CATEGORIES.map((category) => {
    const categoryProducts = getProductsByCategory(category.title)
      .filter(product => !product.hideFromNavbar) // Exclude products hidden from navbar/landing page
      .filter(product => activeIds.has(product.id));

    const products = categoryProducts.map((product) => {
      const defaultVersion = getDefaultVersion(product);
      // Use override customRoutePath if present, otherwise generate it
      const defaultLink = defaultVersion.customRoutePath
        ? `/${defaultVersion.customRoutePath}`
        : `/${generateRouteBasePath(product.path, defaultVersion.version)}`;

      const productInfo = {
        name: product.name,
        description: product.description,
        link: defaultLink,
      };

      // Add versions if product has multiple visible versions
      // (scoped to the active version set so a DOCS_PRODUCT_LATEST_ONLY build
      // doesn't link to a version that wasn't built)
      const activeVersionStrings = activeVersionsByProduct
        ? activeVersionsByProduct[product.id]
        : getActiveVersions(product).map(v => v.version);
      const visibleVersions = product.versions
        .filter(v => !v.hidden)
        .filter(v => activeVersionStrings.includes(v.version));
      if (visibleVersions.length > 1) {
        productInfo.versions = visibleVersions.map((version) => ({
          version: version.label,
          link: version.customLink || (version.customRoutePath ? `/${version.customRoutePath}` : `/${generateRouteBasePath(product.path, version.version)}`),
          isLatest: version.isLatest,
        }));
      }

      return productInfo;
    });

    return {
      title: category.title,
      description: category.description,
      icon: category.icon,
      products: products,
    };
  }).filter(category => category.products.length > 0);
}

/**
 * Generate navbar dropdown items for categories
 */
export function generateNavbarDropdowns() {
  // Map full category names to shortened versions for navbar
  const categoryShortNames = {
    'Identity Management': 'Identity',
    'Privileged Access Management (PAM)': 'PAM',
    'Directory Management': 'Directory',
    'Endpoint Management': 'Endpoint',
    'Data Security Posture Management (DSPM)': 'DSPM',
    'Identity Threat Detection & Response (ITDR)': 'ITDR',
  };

  // In DOCS_PRODUCT single-product mode, render one plain link to the target
  // product instead of filtering its category dropdown — the target may end up
  // in an emptied category, be flagged hideFromNavbar, or land in 'Other'.
  const target = getTargetProductId();
  if (target) {
    const [product] = getActiveProducts();
    if (!product) return [];
    const defaultVersion = getDefaultVersion(product);
    const link = defaultVersion.customRoutePath
      ? `/${defaultVersion.customRoutePath}/`
      : `/${generateRouteBasePath(product.path, defaultVersion.version)}`;
    return [
      {
        label: product.name,
        to: link,
        position: 'left',
      },
    ];
  }

  const activeIds = new Set(getActiveProducts().map(p => p.id));

  return PRODUCT_CATEGORIES.filter((category) => category.title !== 'Other') // Exclude 'Other' category from navbar
    .map((category) => {
      const categoryProducts = getProductsByCategory(category.title)
        .filter(product => !product.hideFromNavbar) // Exclude products hidden from navbar
        .filter(product => activeIds.has(product.id));

      const productLink = (product) => {
        const defaultVersion = getDefaultVersion(product);
        // Use override customRoutePath if present, otherwise generate it
        const link = defaultVersion.customRoutePath
          ? `/${defaultVersion.customRoutePath}/`
          : `/${generateRouteBasePath(product.path, defaultVersion.version)}`;
        return { label: product.name, to: link };
      };

      // Products sharing a navbarGroup collapse into one nested submenu entry
      const items = [];
      const groups = new Map();
      categoryProducts.forEach((product) => {
        if (!product.navbarGroup) {
          items.push(productLink(product));
          return;
        }
        if (!groups.has(product.navbarGroup)) {
          const group = { type: 'custom-nestedDropdown', label: product.navbarGroup, items: [] };
          groups.set(product.navbarGroup, group);
          items.push(group);
        }
        groups.get(product.navbarGroup).items.push(productLink(product));
      });
      groups.forEach((group) => group.items.sort((a, b) => a.label.localeCompare(b.label)));

      // Sort items alphabetically by label
      items.sort((a, b) => a.label.localeCompare(b.label));

      return {
        type: 'dropdown',
        label: categoryShortNames[category.title] || category.title,
        position: 'left',
        items: items,
      };
    });
}
