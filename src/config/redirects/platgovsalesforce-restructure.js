// Redirects for the Strongpoint for Salesforce (platgovsalesforce) restructure
// into the standard documentation zones. Each entry maps an old address to the
// page's new location. platgovsalesforce is a single-version product, so
// addresses carry no version segment.

const PREFIX = '/docs/platgovsalesforce';

// old path (relative to the product) -> new path
const MOVED_PAGES = {
  // Root orphans -> Getting Started
  'what_does_strongpoint_document':                      'getting-started/what_does_strongpoint_document',
  'navigate_strongpoint':                                'getting-started/navigate_strongpoint',
  'faq':                                                 'getting-started/faq',

  // release_7_0/ -> release-notes/
  'release_7_0':                                         'release-notes/whats-new',
  'release_7_0/index':                                   'release-notes/whats-new',

  // installingstrongpoint/ -> Requirements
  'installingstrongpoint/minimum_user_permissions':      'requirements/minimum_user_permissions',
  'installingstrongpoint/sandbox_dev_orgs':              'requirements/sandbox_dev_orgs',
  'installingstrongpoint/features_by_license_type':      'requirements/features_by_license_type',

  // installingstrongpoint/ -> Install and Update
  'installingstrongpoint/installing_strongpoint':        'install/installing_strongpoint',
  'installingstrongpoint/using_getting_started_wizard':  'install/using_getting_started_wizard',
  'installingstrongpoint/setting_up_initial_scan':       'install/setting_up_initial_scan',
  'installingstrongpoint/validating_data':               'install/validating_data',
  'installingstrongpoint/license_manager':               'install/license_manager',

  // installingstrongpoint/ -> Configuration
  'installingstrongpoint/named_credential':              'configuration/named_credential',
  'installingstrongpoint/setting_access_permission':     'configuration/setting_access_permission',
  'installingstrongpoint/config_and_stats':              'configuration/config_and_stats',
  'installingstrongpoint/platform_governor':             'configuration/platform_governor',

  // installingstrongpoint/running_scanner was a duplicate; the scanner/ copy
  // is the one that stays.
  'installingstrongpoint/running_scanner':               'scanner/running_scanner',

  // settings/ -> Configuration
  'settings/settings_overview':                          'configuration/settings_overview',
  'settings/credentials':                                'configuration/credentials',

  // reports/ merged into releasemanagement/
  'reports/reports_overview':                            'releasemanagement/reports_overview',
  'reports/deployment_logs_environment_compare':         'releasemanagement/deployment_logs_environment_compare',
  'reports/deployment_logs_failures':                    'releasemanagement/deployment_logs_failures',
  'reports/deployment_logs_pending_approval':            'releasemanagement/deployment_logs_pending_approval',
  'reports/deployment_logs_rollback':                    'releasemanagement/deployment_logs_rollback',
  'reports/deployment_logs_success':                     'releasemanagement/deployment_logs_success',

  // -> Troubleshooting
  'scanner/scanner_troubleshooting_guide':               'troubleshooting/scanner_troubleshooting_guide',
  'changemanagement/datatracking/data_tracking_troubleshooting': 'troubleshooting/data_tracking_troubleshooting',
};

export const platgovsalesforceRestructureRedirects = Object.entries(MOVED_PAGES).map(
  ([oldPath, newPath]) => ({ from: `${PREFIX}/${oldPath}`, to: `${PREFIX}/${newPath}` }),
);
