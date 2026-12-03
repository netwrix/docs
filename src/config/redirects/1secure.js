// Redirects for the 1Secure docs.
//
// The pages moved into the standard documentation zones
// (gettingstarted/, configuration/, install/) and `setup-and-configuration/`
// was deleted as a duplicate of `configuration/configureitinfrastructure`.
// The product's in-app help links and older bookmarks still use the old
// addresses, so every moved page maps to its new location.

const PREFIX = '/docs/1secure';

// Path before the zone reorganization -> current path (no leading slash).
const MOVED_PAGES = {
  'admin/datacollection/activedirectoryauditing/activedirectoryauditing': 'configuration/datacollection/activedirectoryauditing/',
  'admin/datacollection/activedirectoryauditing/auditlogging': 'configuration/datacollection/activedirectoryauditing/auditlogging',
  'admin/datacollection/activedirectoryauditing/auditlogsrole': 'configuration/datacollection/activedirectoryauditing/auditlogsrole',
  'admin/datacollection/activedirectoryauditing/logonasbatch': 'configuration/datacollection/activedirectoryauditing/logonasbatch',
  'admin/datacollection/activedirectoryauditing/manageauditingsecuritylog': 'configuration/datacollection/activedirectoryauditing/manageauditingsecuritylog',
  'admin/datacollection/activedirectoryauditing/permissionsadcontainer': 'configuration/datacollection/activedirectoryauditing/permissionsadcontainer',
  'admin/datacollection/activedirectoryauditing/permissionsregistrykeys': 'configuration/datacollection/activedirectoryauditing/permissionsregistrykeys',
  'admin/datacollection/computer/backupfilesdirectories': 'configuration/datacollection/computer/backupfilesdirectories',
  'admin/datacollection/computer/overview': 'configuration/datacollection/computer/overview',
  'admin/datacollection/entraid': 'configuration/datacollection/entraid',
  'admin/datacollection/exchangeonline': 'configuration/datacollection/exchangeonline',
  'admin/datacollection/gmsa': 'configuration/datacollection/gmsa',
  'admin/datacollection/logonactivity/nonadminaccount/networkaccess/networkaccess': 'configuration/datacollection/logonactivity/nonadminaccount/networkaccess/',
  'admin/datacollection/logonactivity/nonadminaccount/nondomainadmin': 'configuration/datacollection/logonactivity/nonadminaccount/nondomainadmin',
  'admin/datacollection/logonactivity/overview': 'configuration/datacollection/logonactivity/overview',
  'admin/datacollection/networkattachedstorage': 'configuration/datacollection/networkattachedstorage',
  'admin/datacollection/overview': 'configuration/datacollection/overview',
  'admin/datacollection/sharepointonline': 'configuration/datacollection/sharepointonline',
  'admin/howitworks': 'gettingstarted/howitworks',
  'admin/organizations/sourcesandconnectors/activedirectory': 'configuration/sourcesandconnectors/activedirectory',
  'admin/organizations/sourcesandconnectors/computer': 'configuration/sourcesandconnectors/computer',
  'admin/organizations/sourcesandconnectors/entraid': 'configuration/sourcesandconnectors/entraid',
  'admin/organizations/sourcesandconnectors/exchangeonline': 'configuration/sourcesandconnectors/exchangeonline',
  'admin/organizations/sourcesandconnectors/overview': 'configuration/sourcesandconnectors/overview',
  'admin/organizations/sourcesandconnectors/sharepointonline': 'configuration/sourcesandconnectors/sharepointonline',
  'admin/organizations/sourcesandconnectors/sqlserver': 'configuration/sourcesandconnectors/sqlserver',
  'admin/overview': 'gettingstarted/overview',
  'admin/updatenetwrixcloudagent': 'install/updatenetwrixcloudagent',
  'security/accesscontrol': 'gettingstarted/security/accesscontrol',
  'security/compliance': 'gettingstarted/security/compliance',
  'security/customerdataprivacy': 'gettingstarted/security/customerdataprivacy',
  'security/datasecurity': 'gettingstarted/security/datasecurity',
  'security/overview': 'gettingstarted/security/overview',
  'setup-and-configuration': 'configuration/configureitinfrastructure',
  'setup-and-configuration/index': 'configuration/configureitinfrastructure',
};

export const oneSecureRedirects = Object.entries(MOVED_PAGES).map(([oldPath, newPath]) => ({
  from: `${PREFIX}/${oldPath}`,
  to: `${PREFIX}/${newPath}`,
}));
