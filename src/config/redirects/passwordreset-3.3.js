// Redirects for the Password Reset 3.3 docs.
//
// The 3.3 pages moved from administration/ and evaluation/ into the standard
// documentation zones (release-notes/, getting-started/, requirements/,
// install/, configuration/, admin/, user-guide/, integrations/). The
// evaluation/ pages restated administration/ and were removed, so each maps
// to the page that covers the same topic. Every old address maps to its new
// location, in its versioned and its unversioned form. Version 3.23 keeps the
// old layout and is not redirected.

const VERSION_PREFIX = '/docs/passwordreset/3_3';
const UNVERSIONED_PREFIX = '/docs/passwordreset';

// 3.3 path before the zone reorganization -> current path (no leading slash).
const MOVED_PAGES = {
  'what_new': 'release-notes/whats-new',
  'administration/administration_overview': 'getting-started/overview',
  'administration/installation': 'install/installation-types',
  'administration/configuringpasswordreset/about_tab': 'configuration/about_tab',
  'administration/configuringpasswordreset/configuring_password_reset': 'configuration/configuring_password_reset',
  'administration/configuringpasswordreset/email_tab': 'configuration/email_tab',
  'administration/configuringpasswordreset/enroll_tab': 'configuration/enroll_tab',
  'administration/configuringpasswordreset/general_tab': 'configuration/general_tab',
  'administration/configuringpasswordreset/permissions_tab': 'configuration/permissions_tab',
  'administration/configuringpasswordreset/security_tab': 'configuration/security_tab',
  'administration/configuringpasswordreset/verification_tab': 'configuration/verification_tab',
  'administration/securing_password_reset': 'configuration/securing-password-reset',
  'administration/editing_the_html_templates': 'configuration/html-templates',
  'administration/password_reset_client': 'user-guide/password-reset-client',
  'administration/using_password_reset': 'user-guide/overview',
  'administration/usingthedataconsole/filter_editor': 'admin/data-console/filter_editor',
  'administration/usingthedataconsole/filtering_data': 'admin/data-console/filtering_data',
  'administration/usingthedataconsole/using_the_data_console': 'admin/data-console/using_the_data_console',
  'administration/workingwiththedatabase/moving_to_sql_server': 'admin/database/moving_to_sql_server',
  'administration/workingwiththedatabase/working_with_the_database': 'admin/database/working_with_the_database',
  'evaluation/evaluation_overview': 'getting-started/overview',
  'evaluation/conclusion': 'getting-started/overview',
  'evaluation/installation': 'install/installation-types',
  'evaluation/configuring_password_reset': 'configuration/configuring_password_reset',
  'evaluation/password_reset_client': 'user-guide/password-reset-client',
  'evaluation/using_password_reset': 'user-guide/overview',
  'evaluation/data_console': 'admin/data-console/using_the_data_console',
  'evaluation/using': 'integrations/password-policy-enforcer',
};

const CURRENT_PAGES = new Set(Object.values(MOVED_PAGES));

export const passwordReset33Redirects = Object.entries(MOVED_PAGES).flatMap(([oldPath, newPath]) => {
  if (CURRENT_PAGES.has(oldPath)) {
    throw new Error(`passwordreset-3.3 redirects: ${oldPath} is also a current page`);
  }
  const to = `${VERSION_PREFIX}/${newPath}`;
  return [
    { from: `${VERSION_PREFIX}/${oldPath}`, to },
    { from: `${UNVERSIONED_PREFIX}/${oldPath}`, to },
  ];
});
