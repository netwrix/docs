// Redirects for the 1Secure docs restructure.
//
// The pages moved into the standard documentation zones: orientation and
// security content into gettingstarted/, the agent update topic into install/,
// and data collection plus sources and connectors into configuration/. The
// product's in-app help links and older bookmarks still use the old addresses,
// so every moved page maps to its new location. 1Secure is a single-version
// product, so there is no versioned form of these paths.

const PREFIX = '/docs/1secure';

// Path before the restructure -> current path (no leading slash).
const MOVED_PAGES = {
  'admin/datacollection/activedirectoryauditing':                           'configuration/datacollection/activedirectoryauditing',
  'admin/datacollection/activedirectoryauditing/auditlogging':              'configuration/datacollection/activedirectoryauditing/auditlogging',
  'admin/datacollection/activedirectoryauditing/auditlogsrole':             'configuration/datacollection/activedirectoryauditing/auditlogsrole',
  'admin/datacollection/activedirectoryauditing/logonasbatch':              'configuration/datacollection/activedirectoryauditing/logonasbatch',
  'admin/datacollection/activedirectoryauditing/manageauditingsecuritylog': 'configuration/datacollection/activedirectoryauditing/manageauditingsecuritylog',
  'admin/datacollection/activedirectoryauditing/permissionsadcontainer':    'configuration/datacollection/activedirectoryauditing/permissionsadcontainer',
  'admin/datacollection/activedirectoryauditing/permissionsregistrykeys':   'configuration/datacollection/activedirectoryauditing/permissionsregistrykeys',
  'admin/datacollection/computer/backupfilesdirectories':                   'configuration/datacollection/computer/backupfilesdirectories',
  'admin/datacollection/computer/overview':                                 'configuration/datacollection/computer/overview',
  'admin/datacollection/entraid':                                           'configuration/datacollection/entraid',
  'admin/datacollection/exchangeonline':                                    'configuration/datacollection/exchangeonline',
  'admin/datacollection/gmsa':                                              'configuration/datacollection/gmsa',
  'admin/datacollection/logonactivity/nonadminaccount/networkaccess':       'configuration/datacollection/logonactivity/nonadminaccount/networkaccess',
  'admin/datacollection/logonactivity/nonadminaccount/nondomainadmin':      'configuration/datacollection/logonactivity/nonadminaccount/nondomainadmin',
  'admin/datacollection/logonactivity/overview':                            'configuration/datacollection/logonactivity/overview',
  'admin/datacollection/networkattachedstorage':                            'configuration/datacollection/networkattachedstorage',
  'admin/datacollection/overview':                                          'configuration/datacollection/overview',
  'admin/datacollection/sharepointonline':                                  'configuration/datacollection/sharepointonline',
  'admin/organizations/sourcesandconnectors/activedirectory':               'configuration/sourcesandconnectors/activedirectory',
  'admin/organizations/sourcesandconnectors/computer':                      'configuration/sourcesandconnectors/computer',
  'admin/organizations/sourcesandconnectors/entraid':                       'configuration/sourcesandconnectors/entraid',
  'admin/organizations/sourcesandconnectors/exchangeonline':                'configuration/sourcesandconnectors/exchangeonline',
  'admin/organizations/sourcesandconnectors/overview':                      'configuration/sourcesandconnectors/overview',
  'admin/organizations/sourcesandconnectors/sharepointonline':              'configuration/sourcesandconnectors/sharepointonline',
  'admin/organizations/sourcesandconnectors/sqlserver':                     'configuration/sourcesandconnectors/sqlserver',
  'admin/howitworks':                                                       'gettingstarted/howitworks',
  'admin/overview':                                                         'gettingstarted/overview',
  'security/accesscontrol':                                                 'gettingstarted/security/accesscontrol',
  'security/compliance':                                                    'gettingstarted/security/compliance',
  'security/customerdataprivacy':                                           'gettingstarted/security/customerdataprivacy',
  'security/datasecurity':                                                  'gettingstarted/security/datasecurity',
  'security/overview':                                                      'gettingstarted/security/overview',
  'admin/updatenetwrixcloudagent':                                          'install/updatenetwrixcloudagent',
  'setup-and-configuration':                                                'configuration/configureitinfrastructure',
};

export const oneSecureRestructureRedirects = Object.entries(MOVED_PAGES).map(([oldPath, newPath]) => ({
  from: `${PREFIX}/${oldPath}`,
  to: `${PREFIX}/${newPath}`,
}));
